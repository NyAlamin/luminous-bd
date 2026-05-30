import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Settings } from "./settings.entity";
import { UpdateSettingsDto } from "./dto/update-settings.dto";

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(Settings)
    private readonly repo: Repository<Settings>,
  ) {}

  // Always returns a single row. Creates one with defaults if none exists.
  async get(): Promise<Settings> {
    let settings = await this.repo.findOne({ where: {} });
    if (!settings) {
      settings = this.repo.create();
      await this.repo.save(settings);
    }
    return settings;
  }

  async update(dto: UpdateSettingsDto): Promise<Settings> {
    const settings = await this.get();
    Object.assign(settings, dto);
    return this.repo.save(settings);
  }
}