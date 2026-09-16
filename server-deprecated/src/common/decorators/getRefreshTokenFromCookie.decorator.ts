import { ExecutionContext, createParamDecorator } from '@nestjs/common';

export const RefreshToken = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const { refreshToken } = request.cookies;

    return refreshToken;
  },
);
