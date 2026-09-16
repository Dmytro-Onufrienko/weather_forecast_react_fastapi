import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/incoming/CreateUser.dto';
import { AccessTokenGuard } from 'src/auth/guard/access-token.guard';
import { UserIdFromCookies } from 'src/common/decorators/UserId.decorator';
import { UserDto } from './dto/outcoming/UserDto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() createUserDto: CreateUserDto): Promise<string> {
    return this.userService.createUser(createUserDto);
  }

  @Get()
  @UseGuards(AccessTokenGuard)
  async getUser(@UserIdFromCookies() userId: number): Promise<UserDto> {
    return this.userService.getUserById(userId) as unknown as UserDto;
  }
}
