import { Module } from '@nestjs/common';
import { DataBaseService } from './dataBase.service';
import { DataBaseController } from './dataBase.controller';
import { ConfigModule } from '@nestjs/config';
import dbConfig from './config/db.config';

@Module({
  imports: [
    ConfigModule.forFeature(dbConfig),
  ],
  controllers: [DataBaseController],
  providers: [DataBaseService]
})
export class DataBaseModule {}
