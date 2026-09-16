import { ExecutionContext, createParamDecorator } from '@nestjs/common';

export const getAccessTokenFromCookie = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const { accessToken } = request.cookies;

    return accessToken;
  },
);
