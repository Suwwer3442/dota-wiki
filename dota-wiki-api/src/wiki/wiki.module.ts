import { Module } from '@nestjs/common';
import { WikiController } from './wiki.controller';

import { SharedModule } from 'src/shared/shared.module';

@Module({
  imports: [SharedModule],
  controllers: [WikiController]
})
export class WikiModule { }
