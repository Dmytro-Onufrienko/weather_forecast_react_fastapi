import {
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import { SignInDto } from './dto/incoming/signIn.dto';
import { verify } from 'argon2';
import { Response } from 'express';
import { JwtService } from '@nestjs/jwt';
import jwtConfig from './config/jwt.config';
import { ConfigType } from '@nestjs/config';
import { IActiveUser } from 'src/user/interfaces/activeUser.interface';
import { RefreshTokenIdsStorage } from './refresh-token-ids.storage/refreshTokenIds.storage';
import { randomUUID } from 'crypto';
import { InvalidatedRefreshToken } from './errors/InvalidatedRefreshToken';
import { IUser } from 'src/user/interfaces/IUser';
import { TokenPair } from './types/TokenPair';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
    private readonly refreshTokenIdsStorage: RefreshTokenIdsStorage,
  ) {}

  async signIn(signInDto: SignInDto): Promise<TokenPair> {
    const { email, password } = signInDto;
    const user: IUser = await this.userRepository.findOne({
      where: { email },
      select: ['password', 'id'],
    });
    const passwordMatched = user
      ? await verify(user.password, password)
      : undefined;

    if (user && passwordMatched) {
      return this.generateTokens(user.id);
    }

    throw new UnauthorizedException('Email or password are incorrect!');
  }

  async signOut(token: string): Promise<void> {
    const { userId } = this.jwtService.decode(token) as { userId: number };
    await this.refreshTokenIdsStorage.invalidate(userId);
  }

  async refreshToken(refreshToken: string): Promise<TokenPair> {
    try {
      const { userId, refreshTokenId } = await this.jwtService.verifyAsync<
        Pick<IActiveUser, 'userId'> & { refreshTokenId: string }
      >(refreshToken, {
        secret: this.jwtConfiguration.secret,
        audience: this.jwtConfiguration.audience,
        issuer: this.jwtConfiguration.issuer,
      });
      const tokenIsValid = await this.refreshTokenIdsStorage.validate(
        userId,
        refreshTokenId,
      );

      if (tokenIsValid) {
        await this.refreshTokenIdsStorage.invalidate(userId);

        return this.generateTokens(userId);
      }

      throw new Error('Refresh token is unvalid!');
    } catch (error) {
      const errorMessage =
        error instanceof InvalidatedRefreshToken
          ? 'Access denied!'
          : error.message;

      throw new UnauthorizedException(errorMessage);
    }
  }

  async generateTokens(userId: number): Promise<TokenPair> {
    const refreshTokenId: string = randomUUID();
    const [accessToken, refreshToken] = await Promise.all([
      this.signToken<Partial<IActiveUser>>(
        userId,
        this.jwtConfiguration.accessTokenTtl,
      ),
      this.signToken(userId, this.jwtConfiguration.refreshTokenTtl, {
        refreshTokenId,
      }),
    ]);
    await this.refreshTokenIdsStorage.insert(userId, refreshTokenId);

    return {
      accessToken,
      refreshToken,
    };
  }

  setTokensToCookies(response: Response, tokens?: TokenPair): void {
    const isTokens = Boolean(tokens)
    response.cookie('accessToken', tokens?.accessToken || '', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });
    response.cookie('refreshToken', tokens?.refreshToken || '', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });
    response.cookie('loggedIn', isTokens)
  }

  private async signToken<Payload>(
    userId: number,
    expiresIn: number,
    payload?: Payload,
  ): Promise<string> {
    return await this.jwtService.signAsync(
      {
        userId,
        ...payload,
      },
      {
        audience: this.jwtConfiguration.audience,
        issuer: this.jwtConfiguration.issuer,
        secret: this.jwtConfiguration.secret,
        expiresIn,
      },
    );
  }
}
