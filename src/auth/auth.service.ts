import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

import { JwtService } from '@nestjs/jwt';
import { User as UserType } from '../users/users.types.js';
import { access } from 'fs';

import { ConfigService } from '@nestjs/config';

import { createHash } from 'crypto';

import * as bcrypt from 'bcrypt';


@Injectable()
export class AuthService {
    constructor(
        private readonly usersService:UsersService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService
    ){}

    async logout(userId:string){
        this.usersService.clearRefreshToken(userId)
        return{
            message:"Выход выполнен"
        }
    }

    hashToken(token:string){
        return createHash("sha256").update(token).digest("hex")
    }

        async validateUser(name: string, password: string) {
        const user = await this.usersService.findByName(name);

        if (!user) {
            console.log('User not found');
            return null;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) { 
            console.log('Password mismatch');
            return null;
        }

        return {
            id: user.id, 
            name: user.name,
            role: user.role
        };
    }

    async login(user: any) {
        let dbUser = user;
        if (!user.id) {
            dbUser = await this.usersService.findByName(user.name);
        }

        if (!dbUser) {
            throw new UnauthorizedException('Пользователь не найден');
        }

        const payload = { 
            sub: dbUser.id, 
            name: dbUser.name, 
            role: dbUser.role 
        };

        const accessToken = this.jwtService.sign(payload);

        const refreshToken = this.jwtService.sign(payload, {
            secret: this.configService.get<string>("JWT_REFRESH_SECRET"),
            expiresIn: "7d"
        });

        const refreshTokenHash = this.hashToken(refreshToken);
        
        await this.usersService.saveRefreshToken(dbUser.id, refreshTokenHash);

        return {
            access_token: accessToken,
            refresh_token: refreshToken
        };
    }

    async refreshToken(refreshToken:string){
        try{
            const payload = this.jwtService.verify(refreshToken,{
                secret: this.configService.get<string>("JWT_REFRESH_SECRET")
            })
            const user = await this.usersService.findById(payload.sub)
            if(!user){
                throw new UnauthorizedException()
            }

            const tokenHash= this.hashToken(refreshToken)
            if(user.refreshTokenHash!==tokenHash){
                throw new UnauthorizedException("Токен отозван")
            }
            return this.login(user)
        }
        catch{
            throw new UnauthorizedException("Refresh token недействителен или ситек")
        }
    }
}
