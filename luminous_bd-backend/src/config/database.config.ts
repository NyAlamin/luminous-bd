import { ConfigService } from "@nestjs/config";
import { TypeOrmModuleOptions } from "@nestjs/typeorm";

// Local dev: plain connection, synchronize on (auto-creates tables from entities).
// Production later (Supabase): SSL required, synchronize OFF (we use migrations there).
export const databaseConfig = (
  config: ConfigService,
): TypeOrmModuleOptions => {
  const isProd = config.get<string>("NODE_ENV") === "production";

  return {
    type: "postgres",
    host: config.get<string>("DB_HOST", "localhost"),
    port: config.get<number>("DB_PORT", 5432),
    username: config.get<string>("DB_USERNAME", "postgres"),
    password: config.get<string>("DB_PASSWORD", "postgres"),
    database: config.get<string>("DB_NAME", "luminous_bd"),
    autoLoadEntities: true,
    synchronize: !isProd,
    ssl: isProd ? { rejectUnauthorized: false } : false,
  };
};