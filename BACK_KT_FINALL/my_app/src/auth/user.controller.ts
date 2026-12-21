import { Controller, Post, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { User } from "./user.decorator.js";
import type { User as UserType } from "../users/users.types.js";

@Controller("auth")
export class AuthController{
    @Post("login")
    @UseGuards(AuthGuard("local"))
    login(@User() user:UserType){
        return user
    }
}