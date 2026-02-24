
import { Controller, Post, Body, UnauthorizedException, Get, Query } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('api/auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService
    ) { }

    @Post('register')
    async register(@Body() body: { email: string, password: string, steamId: string, username?: string, question?: string, answer?: string }) {
        return this.authService.register(body);
    }

    @Post('login')
    async login(@Body() body: { email: string, password: string }) {
        const user = await this.authService.validateUser(body.email, body.password);
        if (!user) {
            throw new UnauthorizedException('Identity Mismatch: Incorrect Email or Password');
        }
        return this.authService.login(user);
    }

    @Get('security-question')
    async getQuestion(@Query('email') email: string) {
        return this.authService.getSecurityQuestion(email);
    }

    @Post('confirm-reset')
    async confirmReset(@Body() body: { email: string, answer: string, newPass: string }) {
        return this.authService.resetWithAnswer(body.email, body.answer, body.newPass);
    }

    @Post('delete-account')
    async deleteAccount(@Body() body: { email: string }) {
        return this.authService.deleteAccount(body.email);
    }

    @Post('update-profile')
    async updateProfile(@Body() body: { email: string, username: string, avatar: string }) {
        return this.authService.updateProfile(body.email, { username: body.username, avatar: body.avatar });
    }

    @Get('status')
    async getStatus() {
        return { status: 'Secure Auth Core Online (v4.0)' };
    }
}
