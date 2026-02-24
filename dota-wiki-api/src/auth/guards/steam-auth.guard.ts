
import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class SteamAuthGuard extends AuthGuard('steam') {
    async canActivate(context: ExecutionContext): Promise<boolean> {
        try {
            const result = (await super.canActivate(context)) as boolean;
            return result;
        } catch (err) {
            const response = context.switchToHttp().getResponse();
            console.error('[STEAM AUTH GUARD ERROR]', err.message);
            // Redirect on verification failure (invalid API key, etc.)
            response.redirect('http://localhost:5173/login?error=auth_failed');
            return false;
        }
    }
}
