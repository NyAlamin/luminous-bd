import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { ROLES_KEY } from "../decorators/roles.decorator";
import { User } from "../../users/user.entity";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Read the roles declared on the handler or its controller class.
    const required = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // No @Roles() on the route, so any authenticated user is fine.
    if (!required || required.length === 0) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user as User | undefined;

    if (!user || !user.role) {
      throw new ForbiddenException("Access denied");
    }

    if (!required.includes(user.role.name)) {
      throw new ForbiddenException(
        `This action requires one of: ${required.join(", ")}`,
      );
    }

    return true;
  }
}