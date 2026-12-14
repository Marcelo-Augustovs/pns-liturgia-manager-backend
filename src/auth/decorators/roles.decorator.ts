// src/auth/decorators/roles.decorator.ts
import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

/**
 * Decorator @Roles() — especifica os roles necessários para acessar uma rota.
 * Deve ser usado em conjunto com RolesGuard.
 *
 * @example
 * @Roles('admin', 'sacrista')
 * @Delete(':id')
 * remove(@Param('id') id: string) { ... }
 */
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
