import { ConfigService } from "@nestjs/config";
import { DataSource, DataSourceOptions } from "typeorm";
import { config } from 'dotenv';

config();
 
const configService = new ConfigService();

const options: DataSourceOptions = {
  type: 'postgres',
  host: configService.get('DB_HOST'),
  port: configService.get('DB_PORT'),
  username: configService.get('DB_USERNAME'),
  password: configService.get('DB_PASSWORD'),
  database: configService.get('DB_NAME'),
  entities: ['dist/src/**/**/*.entity{.js, .ts}'],
  migrations: ['dist/migrations/**/**/*.js'],
}

const dataSource = new DataSource(options);

export default dataSource