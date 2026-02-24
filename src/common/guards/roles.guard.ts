/* src/auth/guards/roles.guard.ts */
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Get required roles from decorator
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    console.log('RolesGuard requiredRoles:', requiredRoles);

    // Agar koi role define nahi hai, allow kar do
    if (!requiredRoles) return true;

    // Get user from request
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    console.log('RolesGuard user object:', user);

    if (!user) {
      console.log('No user found in request!');
      return false;
    }

    // Debug check: role matching
    const hasRole = requiredRoles.includes(user.role);
    console.log(`Does user have role? ${hasRole} (user.role=${user.role})`);

    return hasRole;
  }
}
