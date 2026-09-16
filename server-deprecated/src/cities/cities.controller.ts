import { Body, Controller, Get, Post, Put, Query, UseGuards } from '@nestjs/common';
import { CitiesService } from './cities.service';
import { AccessTokenGuard } from 'src/auth/guard/access-token.guard';
import { UserIdFromCookies } from 'src/common/decorators/UserId.decorator';
import { CityDto } from './dto/outcomig/CityDto';
import { DeleteResult } from 'typeorm';

@Controller()
export class CitiesController {
  constructor(
    private readonly citiesService: CitiesService,
    ) {}
  
  @Get('user/cities')
  @UseGuards(AccessTokenGuard)
  getCities(@UserIdFromCookies() userId: number): Promise<CityDto[]> {
    return this.citiesService.getUserCities(userId) as Promise<CityDto[]>
  }

  @Get('cities')
  @UseGuards(AccessTokenGuard)
  findCity(
    @Query('prefix') prefix?: string,
    @Query('limit') limit?: number
  ): Promise<CityDto[]> {
    const cityName: string = prefix ?? '';
    return this.citiesService.findCitiesWithPrefix(cityName, limit) as Promise<CityDto[]>
  }

  @Post('cities/create')
  @UseGuards(AccessTokenGuard)
  createCity(@Body('cityData') cityDto: CityDto): Promise<void> {
    return this.citiesService.createCity(cityDto)
  }

  @Post('cities/add')
  @UseGuards(AccessTokenGuard)
  addCity(
    @Body('cityId') cityId: number, 
    @UserIdFromCookies() userId: number
  ): Promise<void> {
    return this.citiesService.addCity(cityId, userId)
  }

  @Put('cities/remove')
  @UseGuards(AccessTokenGuard)
  removeCity(
    @Body('cityId') cityId: number,
    @UserIdFromCookies() userId: number
  ): Promise<DeleteResult> {
    return this.citiesService.removeCity(cityId, userId)
  }
}
