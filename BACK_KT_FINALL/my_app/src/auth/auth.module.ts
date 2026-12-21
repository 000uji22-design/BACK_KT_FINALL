import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

import { UsersModule } from '../users/users.module.js';

import { LocalStrategy } from './strategies/local.strategy.js';
import { PassportModule } from '@nestjs/passport';

import { ConfigModule, ConfigService } from '@nestjs/config';
import {JwtModule} from "@nestjs/jwt"

import { JwtStrategy } from './strategies/jwt.strategy.js';

@Module({
  controllers: [AuthController],
  providers: [AuthService, LocalStrategy, JwtStrategy],

  imports:[UsersModule, 
    PassportModule, 
    ConfigModule, 
    JwtModule.registerAsync({
      imports:[ConfigModule],
      inject: [ConfigService],

      useFactory:(configService:ConfigService)=>({
        secret: configService.get<string>("JWT_SECRET"),
        signOptions:{
          expiresIn:"15m"
        }
      })
    })]
})
export class AuthModule {}
