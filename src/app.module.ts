import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validate } from 'class-validator';
import {SequelizeModule} from '@nestjs/sequelize'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true,
      validate:validate,
    }),
    SequelizeModule.forRoot({
      dialect :'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      models: [],
    }),
  ],
})
export class AppModule {}
