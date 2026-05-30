import { SetMetadata } from "@nestjs/common";

export const ROLES_KEY = "roles";

// Usage: @Roles("Super Admin", "Admin")
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);