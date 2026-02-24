/* eslint-disable prettier/prettier */
// src/config/database.config.ts
import { SequelizeModuleOptions } from '@nestjs/sequelize';
import { ConfigService } from '@nestjs/config';

export const databaseConfig = (
  config: ConfigService,
): SequelizeModuleOptions => ({
  dialect: 'mysql',
  host: config.get<string>('DB_HOST'),
  port: config.get<number>('DB_PORT'),
  username: config.get<string>('DB_USER'),
  password: config.get<string>('DB_PASS'),
  database: config.get<string>('DB_NAME'),
  autoLoadModels: true,
  synchronize: true,
  sync: { alter: { drop: false } }, // Development ke liye, production mein false kar dena
});
