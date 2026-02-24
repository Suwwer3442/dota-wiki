
import { CanActivate, ExecutionContext, Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StealthAdminGuard implements CanActivate {
    private readonly SUPER_ADMIN_ID = '76561199122139110';

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        // In this simple app, we can check for a custom header or token if needed, 
        // but the user wants it to be based on the logged-in user.
        // Assuming request.user is populated by some guard or middleware.

        const user = request.user;

        if (user && user.steamId === this.SUPER_ADMIN_ID) {
            return true;
        }

        // STEALTH SECURITY: Return 404 instead of 403
        throw new NotFoundException();
    }
}
