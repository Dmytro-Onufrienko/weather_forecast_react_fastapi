import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { CommonModule } from './common/common.module';
import { ForecastModule } from './forecast/forecast.module';
import { CitiesModule } from './cities/cities.module';
import jwtConfig from './auth/config/jwt.config';
import { CacheModule } from '@nestjs/cache-manager';
import { DataBaseModule } from './dataBase/dataBase.module';
import dbConfig from './dataBase/config/db.config';


@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [
    AuthModule,
    UserModule,
    CitiesModule,
    CommonModule,
    DataBaseModule,
    ForecastModule,
    CacheModule.register(),
    ConfigModule.forFeature(dbConfig),
    ConfigModule.forFeature(jwtConfig),
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.registerAsync(jwtConfig.asProvider()),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        synchronize: true,
        entities: [__dirname + '/**/*.entity{.js, .ts}'],
      }),
    }),
  ],
})
export class AppModule {}
