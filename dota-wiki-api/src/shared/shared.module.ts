import { Module } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import { OpenDotaService } from './open-dota/open-dota.service';

@Module({
  providers: [DatabaseService, OpenDotaService],
  exports: [DatabaseService, OpenDotaService]
})
export class SharedModule { }
