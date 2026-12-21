import { Controller, Get, Param, Post, Patch, Body, Delete } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService:UsersService){}

    @Get()
    getUsers(){
        //Из сервиса вытаскиваем тот самый getUsers
        return this.usersService.getUsers()
    }


    //Ищем по id и так же через сервер
    @Get(":id")
    getUser(@Param("id") id:string){
        return this.usersService.getUser(id)
    }

    @Post()
    createUser(@Body() body:CreateUserDto){
        return this.usersService.createUser(body.name, body.password)
    }


    @Patch(':id')
    updateUser(@Param("id") id:string, @Body() dto: UpdateUserDto){
        return this.usersService.updateUser(id,dto)
    }


    @Delete(":id")
    deleteUser(@Param("id") id:string){
        return this.usersService.deleteUser(id)
    }
}
