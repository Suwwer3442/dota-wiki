
import { Injectable, UnauthorizedException, ConflictException, NotFoundException, OnModuleInit } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { OpenDotaService } from '../shared/open-dota/open-dota.service';
import { DatabaseService } from '../shared/database/database.service';

export interface User {
    id: string;
    email: string;
    password: string;
    steamId: string;
    username: string;
    avatar: string;
    isAdmin: boolean;
    isVerified: boolean;
    securityQuestion: string;
    securityAnswer: string;
}

@Injectable()
export class AuthService implements OnModuleInit {
    private users: User[] = [];
    private readonly SUPER_ADMIN_ID = '76561198322639434';

    constructor(
        private jwtService: JwtService,
        private openDota: OpenDotaService,
        private db: DatabaseService
    ) { }

    onModuleInit() {
        const dbUsers = this.db.getUsers();
        this.users = dbUsers.map(u => ({
            ...u,
            isAdmin: Boolean(u.isAdmin),
            isVerified: Boolean(u.isVerified)
        }));

        if (!this.users.find(u => u.email === 'admin@dota.com')) {
            const admin: User = {
                id: 'admin_1',
                email: 'admin@dota.com',
                password: 'admin',
                steamId: this.SUPER_ADMIN_ID,
                username: 'Archives Overseer',
                avatar: 'https://avatars.akamai.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_full.jpg',
                isAdmin: true,
                isVerified: true,
                securityQuestion: 'What is your role?',
                securityAnswer: 'Guardian'
            };
            this.db.saveUser({ ...admin, isAdmin: 1, isVerified: 1 });
            this.users.push(admin);
        }
    }

    private to64(id: string): string {
        try {
            const bigId = BigInt(id);
            const baseId = 76561197960265728n;
            if (!id.startsWith('7656')) {
                return (bigId + baseId).toString();
            }
            return id;
        } catch (e) {
            return id;
        }
    }

    async register(data: { email: string, password: string, steamId?: string, username?: string, question?: string, answer?: string }) {
        if (this.users.find(u => u.email === data.email)) {
            throw new ConflictException('Email already registered in the archives.');
        }

        let normalizedId = data.steamId ? this.to64(data.steamId) : null;
        let username = data.username || (normalizedId ? `Subject_${normalizedId.slice(-4)}` : 'Anonymous_Archivist');
        let avatar = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png';

        if (normalizedId) {
            try {
                const id32 = (BigInt(normalizedId) - 76561197960265728n).toString();
                const profile: any = await this.openDota.fetchPlayer(id32);
                if (profile && profile.profile) {
                    if (!data.username) username = profile.profile.personaname;
                    avatar = profile.profile.avatarfull;
                }
            } catch (e) { }
        }

        const newUser: User = {
            id: Date.now().toString(),
            email: data.email,
            password: data.password,
            steamId: normalizedId || 'none',
            username,
            avatar,
            isAdmin: normalizedId === this.SUPER_ADMIN_ID,
            isVerified: true,
            securityQuestion: data.question || 'none',
            securityAnswer: (data.answer || 'none').toLowerCase().trim()
        };

        this.db.saveUser({
            ...newUser,
            isAdmin: newUser.isAdmin ? 1 : 0,
            isVerified: newUser.isVerified ? 1 : 0
        });
        this.users.push(newUser);
        return this.generateLoginResponse(newUser);
    }

    async validateUser(email: string, pass: string): Promise<User | null> {
        return this.users.find(u => u.email === email && u.password === pass) || null;
    }

    async getSecurityQuestion(email: string) {
        const user = this.users.find(u => u.email === email);
        if (!user) throw new NotFoundException('Archives do not contain this scroll (Email not found).');
        return { question: user.securityQuestion };
    }

    async resetWithAnswer(email: string, answer: string, newPass: string) {
        const user = this.users.find(u => u.email === email);
        if (!user) throw new NotFoundException('Account not found.');

        if (user.securityAnswer !== answer.toLowerCase().trim()) {
            throw new UnauthorizedException('Identity proof failed: Security answer is incorrect.');
        }

        user.password = newPass;
        this.db.updateUserPassword(email, newPass);
        return { message: 'Secret Key updated successfully.' };
    }

    async deleteAccount(email: string) {
        const index = this.users.findIndex(u => u.email === email);
        if (index !== -1) {
            this.users.splice(index, 1);
        }
        this.db.deleteUser(email);
        return { message: 'Identity erased from official archives.' };
    }

    async updateProfile(email: string, data: { username: string, avatar: string }) {
        const user = this.users.find(u => u.email === email);
        if (!user) throw new NotFoundException('Account not found.');

        user.username = data.username;
        user.avatar = data.avatar;

        this.db.saveUser({
            ...user,
            isAdmin: user.isAdmin ? 1 : 0,
            isVerified: user.isVerified ? 1 : 0
        });

        return {
            user: {
                id: user.id,
                email: user.email,
                steamId: user.steamId,
                username: user.username,
                avatar: user.avatar,
                isAdmin: user.isAdmin
            },
            message: 'Archive identity updated.'
        };
    }

    async login(user: User) {
        try {
            const id32 = (BigInt(user.steamId) - 76561197960265728n).toString();
            const fresh: any = await this.openDota.fetchPlayer(id32);
            if (fresh && fresh.profile) {
                user.username = fresh.profile.personaname;
                user.avatar = fresh.profile.avatarfull;
                this.db.saveUser({ ...user, isAdmin: user.isAdmin ? 1 : 0, isVerified: user.isVerified ? 1 : 0 });
            }
        } catch (e) { }

        return this.generateLoginResponse(user);
    }

    private generateLoginResponse(user: User) {
        const payload = {
            sub: user.id,
            email: user.email,
            steamId: user.steamId,
            username: user.username,
            avatar: user.avatar,
            isAdmin: user.isAdmin
        };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                steamId: user.steamId,
                username: user.username,
                avatar: user.avatar,
                isAdmin: user.isAdmin
            }
        };
    }
}
