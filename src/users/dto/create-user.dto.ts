import { Type } from "class-transformer";
import { IsNumber, IsString, Max, MaxLength,Min, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";


export class CreateUserDto{
    @IsString()
    @MinLength(2)
    @MaxLength(25)
    @ApiProperty({
        example:"Nasty",
        description:"Имя пользователя"
    })
    name!: string;

    @MaxLength(12)
    @MinLength(8)
    @ApiProperty({
        example: "password123",
        description: "Пароль (от 8 до 12 символов)"
    })
    password!:string
}