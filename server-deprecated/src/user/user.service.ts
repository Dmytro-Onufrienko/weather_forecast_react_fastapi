import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { hash } from 'argon2';
import { IUser } from './interfaces/IUser';
import { Credentials } from './types/Credentials';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>,
  ) {}

  async createUser({ email, password }: Credentials): Promise<string> {
    const userIsExist: IUser = await this.userRepository.findOne({ where: { email } });

    if (userIsExist) {
      throw new BadRequestException('This email is already exist!');
    }

    await this.userRepository.save({
      email,
      password: await hash(password),
    });

    return 'Account successfully created';
  }

  async getUserById(userId: number): Promise<IUser> {
    const user: IUser = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (user) {
      return user;
    }

    throw new BadRequestException('User was not found!');
  }

  async getUserCities(userId: number): Promise<IUser> {
    const user: IUser = await this.userRepository.findOne({
      where: { id: userId },
      relations: { cities: true }
    });

    if (user) {
      return user;
    }

    throw new BadRequestException('User was not found!');
  }

  async saveUser(user: IUser): Promise<void> {
    await this.userRepository.save<IUser>(user);
  }

  async updateUser<Value>(userId: number, propertyName: string, propertyValue: Value): Promise<void> {
    const user: IUser = await this.getUserById(userId) as UserEntity;
    const updatedUser: IUser = {
      ...user,
      [propertyName]: propertyValue,
    };
    await this.saveUser(updatedUser)
  }
}
