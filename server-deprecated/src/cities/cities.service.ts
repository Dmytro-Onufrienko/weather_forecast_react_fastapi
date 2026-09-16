import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, Repository } from 'typeorm';
import { CityEntity } from './entities/city.entity';
import { UserService } from 'src/user/user.service';
import { ICity } from './interfaces/ICity';
import { UserCityEntity } from './entities/userCity.entity';


@Injectable()
export class CitiesService {
  constructor(
    @InjectRepository(CityEntity)
    private readonly cityRepository: Repository<CityEntity>,
    @InjectRepository(UserCityEntity)
    private readonly userCityRepository: Repository<UserCityEntity>,
    private readonly userService: UserService,
  ) {}

  async findCitiesWithPrefix(prefix: string, limit?: number): Promise<ICity[]> {
    return <Promise<ICity[]>>this.cityRepository.createQueryBuilder('city')
      .where('city.name LIKE :prefix', { prefix: `${prefix}%` })
      .limit(limit ?? 10)
      .getMany()
  }

  async createCity(cityData: ICity): Promise<void> {
    const city: ICity = this.cityRepository.create(cityData) as ICity
    await this.cityRepository.save<ICity>(city)
  }

  async addCity(cityId: number, userId: number): Promise<void> {
    const city: ICity = await this.cityRepository.findOne({where: { id: cityId }}) as ICity;
    const user = await this.userService.getUserById(userId);
    const userCity: UserCityEntity = this.userCityRepository.create({user, city})
    await this.userCityRepository.save(userCity)
  }

  async removeCity(cityId: number, userId: number): Promise<DeleteResult> {
    return await this.userCityRepository.delete({ user: { id: userId }, city: {id: cityId} })
  }

  async getUserCities(userId: number): Promise<ICity[]> {
    const userCities = await this.userCityRepository.find({
      where: { user: { id: userId } },
      relations: ['city'],
    });

    return userCities.map((userCity) => userCity.city);
  }

  async getCityById(id: number): Promise<ICity> {
    return await this.cityRepository.findOne({where: {id}})
  }

  async getCityByOpenWeatherId(openWeatherId: number): Promise<ICity> {
    return await this.cityRepository.findOne({where: {openWeatherId}})
  }
  
}
