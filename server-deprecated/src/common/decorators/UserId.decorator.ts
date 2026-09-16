import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

export const UserIdFromCookies = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): number => {
    const jwtService = new JwtService();
    const request = ctx.switchToHttp().getRequest();
    const { accessToken } = request.cookies;
    const { userId } = jwtService.decode(accessToken) as { userId: number };

    return userId;
  },
);

