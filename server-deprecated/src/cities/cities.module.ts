import { CityEntity } from './entities/city.entity';
import { Module } from '@nestjs/common';
import { CitiesController } from './cities.controller';
import { CitiesService } from './cities.service';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import jwtConfig from 'src/auth/config/jwt.config';
import { UserEntity } from 'src/user/entities/user.entity';
import { UserModule } from 'src/user/user.module';
import { HttpModule } from '@nestjs/axios';
import { UserService } from 'src/user/user.service';
import { UserCityEntity } from './entities/userCity.entity';

@Module({
  exports: [CitiesService],
  imports: [
    UserModule,
    HttpModule,
    TypeOrmModule.forFeature([UserEntity, CityEntity, UserCityEntity]),
    JwtModule.registerAsync(jwtConfig.asProvider()),
    ConfigModule.forFeature(jwtConfig),
  ],
  controllers: [CitiesController],
  providers: [CitiesService, UserService]
})
export class CitiesModule {}
