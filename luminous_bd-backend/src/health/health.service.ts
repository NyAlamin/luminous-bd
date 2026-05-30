import { Injectable } from "@nestjs/common";
import { InjectDataSource } from "@nestjs/typeorm";
import { DataSource } from "typeorm";

@Injectable()
export class HealthService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async check() {
    let dbConnected = false;
    try {
      // Trivial query that proves Postgres is responding
      await this.dataSource.query("SELECT 1");
      dbConnected = true;
    } catch {
      dbConnected = false;
    }

    return {
      status: "ok",
      service: "luminous-bd-backend",
      database: dbConnected ? "connected" : "disconnected",
      timestamp: new Date().toISOString(),
    };
  }
}