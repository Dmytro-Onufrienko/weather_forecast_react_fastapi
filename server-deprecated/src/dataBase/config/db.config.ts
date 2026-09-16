import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => {
  return {
    DB_HOST: Number(process.env.DB_HOST),
    REDIS_PORT: Number(process.env.REDIS_PORT),
    DB_PORT: Number(process.env.DB_PORT),
    DB_USERNAME: process.env.DB_USERNAME,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_NAME: process.env.DB_NAME,
    refreshTokenTtl: parseInt(process.env.JWT_REFRESH_TTL),
  };
});
