import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';

@Injectable()
export class DataBaseService {
  constructor(private configService: ConfigService,) {}

  connectRedis (): Redis { 
    return new Redis({
      host: this.configService.get('DB_HOST'),
      port: this.configService.get('REDIS_PORT'),
    });
  }
}
