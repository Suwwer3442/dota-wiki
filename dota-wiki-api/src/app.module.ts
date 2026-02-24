
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SharedModule } from './shared/shared.module';
import { WikiModule } from './wiki/wiki.module';
import { PlayerModule } from './player/player.module';
import { AuthModule } from './auth/auth.module';
import { AdminController } from './admin/admin.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SharedModule,
    WikiModule,
    PlayerModule,
    AuthModule
  ],
  controllers: [AppController, AdminController],
  providers: [AppService],
})
export class AppModule { }
