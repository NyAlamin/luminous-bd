import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  InternalServerErrorException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import * as bcrypt from "bcrypt";
import { UsersService } from "../users/users.service";
import { Role } from "../roles/role.entity";
import { User } from "../users/user.entity";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import { JwtPayload } from "./strategies/jwt.strategy";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    @InjectRepository(Role)
    private readonly rolesRepo: Repository<Role>,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException("An account with this email already exists");
    }

    const customerRole = await this.rolesRepo.findOne({ where: { name: "Customer" } });
    if (!customerRole) {
      throw new InternalServerErrorException(
        "Customer role missing. Roles should have seeded on boot.",
      );
    }

    const hash = await bcrypt.hash(dto.password, 10);

    const user = await this.usersService.create({
      fullName: dto.fullName,
      email: dto.email,
      password: hash,
      phone: dto.phone,
      roleId: customerRole.id,
    });

    // Auto-login after register: send tokens back so the frontend can
    // store them immediately without a second call.
    const tokens = await this.issueTokens(user);
    return { user: this.sanitize(user), ...tokens };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmailWithPassword(dto.email);
    if (!user) throw new UnauthorizedException("Invalid email or password");

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) throw new UnauthorizedException("Invalid email or password");

    if (!user.isActive) throw new UnauthorizedException("Account is suspended");

    const tokens = await this.issueTokens(user);
    return { user: this.sanitize(user), ...tokens };
  }

  async refreshTokens(refreshToken: string) {
    // Verify signature and expiry first.
    let payload: JwtPayload;
    try {
      payload = await this.jwtService.verifyAsync<JwtPayload>(refreshToken, {
        secret: this.config.get<string>("JWT_REFRESH_SECRET"),
      });
    } catch {
      throw new UnauthorizedException("Invalid refresh token");
    }

    // Load the user along with the stored hashed refresh token.
    const user = await this.usersService.findByIdWithRefreshToken(payload.sub);
    if (!user || !user.hashedRefreshToken) {
      throw new UnauthorizedException("Access denied");
    }
    if (!user.isActive) {
      throw new UnauthorizedException("Account is suspended");
    }

    // Make sure the token sent in matches the one we last issued.
    // Catches reuse of an old token after the user logged out or refreshed.
    const matches = await bcrypt.compare(refreshToken, user.hashedRefreshToken);
    if (!matches) {
      throw new UnauthorizedException("Access denied");
    }

    // Issue a fresh pair (rotation).
    const tokens = await this.issueTokens(user);
    return tokens;
  }

  async logout(userId: string) {
    await this.usersService.updateRefreshToken(userId, null);
    return { message: "Logged out successfully" };
  }

  async getMe(userId: string) {
    const user = await this.usersService.findByIdOrFail(userId);
    return this.sanitize(user);
  }

  // Build access + refresh, and store the hashed refresh on the user.
  private async issueTokens(user: User) {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role?.name ?? "Customer",
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.config.getOrThrow<string>("JWT_ACCESS_SECRET"),
      expiresIn: this.config.get<string>("JWT_ACCESS_EXPIRES", "15m") as any,
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.config.getOrThrow<string>("JWT_REFRESH_SECRET"),
      expiresIn: this.config.get<string>("JWT_REFRESH_EXPIRES", "7d") as any,
    });

    const hashed = await bcrypt.hash(refreshToken, 10);
    await this.usersService.updateRefreshToken(user.id, hashed);

    return { accessToken, refreshToken };
  }

  private sanitize(user: User) {
    const { password, hashedRefreshToken, ...safe } = user as any;
    return safe;
  }
}