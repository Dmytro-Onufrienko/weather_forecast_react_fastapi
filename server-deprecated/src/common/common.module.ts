import { Module } from '@nestjs/common';
import { CommonController } from './common.controller';
import { CommonService } from './common.service';
import { BaseApi } from './api/baseApi';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    HttpModule
  ],
  controllers: [CommonController],
  providers: [CommonService, BaseApi],
  exports: [BaseApi],
})
export class CommonModule {}
