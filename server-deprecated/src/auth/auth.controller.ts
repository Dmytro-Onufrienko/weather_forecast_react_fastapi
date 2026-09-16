import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Res,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/incoming/signIn.dto';
import { Response } from 'express';
import { RefreshToken } from 'src/common/decorators/getRefreshTokenFromCookie.decorator';
import { SignedInDto } from './dto/outcoming/SignedInDto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async signIn(
    @Res({ passthrough: true }) response: Response,
    @Body() signInDto: SignInDto,
  ) {
    const tokens: SignedInDto = await this.authService.signIn(signInDto);
    this.authService.setTokensToCookies(response, tokens);
  }

  @Post('logout')
  async signOut(
    @Res({ passthrough: true }) response: Response,
    @RefreshToken() refreshToken: string
  ): Promise<void> {
    refreshToken !== '' && this.authService.signOut(refreshToken);
    this.authService.setTokensToCookies(response)
  }

  @HttpCode(HttpStatus.OK)
  @Post('refresh-token')
  async refreshToken(
    @Res({ passthrough: true }) response: Response,
    @RefreshToken() refreshToken: string,
  ): Promise<void> {
    const tokens: SignedInDto = await this.authService.refreshToken(refreshToken);
    this.authService.setTokensToCookies(response, tokens);
  }
}
