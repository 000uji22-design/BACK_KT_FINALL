import { Controller, Post, UseGuards, Get, Req, Body, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { User } from './user.decorator.js';
import type { User as UserType } from '../users/users.types.js';
import { AuthService } from './auth.service.js';

import { Roles } from './roles.decorator.js';
import { Role } from '../users/role.enum.js';
import { RolesGuard } from './guards/roles.guard.js';

import { LoginDto } from './dto/login.dto.js';
import { ApiBody } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService){}

    @Post("login")
    @UseGuards(AuthGuard('local'))
    @ApiBody({ type: LoginDto })
    login(@Body() @User() user: UserType){
        return this.authService.login(user)
    }

    @Get("profile")
    @UseGuards(AuthGuard("jwt"))
    getProfile(@User() user:UserType){
        return user
    }


    @Post("refresh")
    refresh(@Body() body:{refresh_token: string}){
        return this.authService.refreshToken(body.refresh_token)
    }

    @Post("logout")
    @UseGuards(AuthGuard("jwt"))
    logout(@Request() req:{user: {id: string}}){
        return this.authService.logout(req.user.id)
    }

    @Get('admin')
    @Roles(Role.ADMIN)
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    adminDashboard() {
        return { message: 'Admin dashboard' };
    }
}
