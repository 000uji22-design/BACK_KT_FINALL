import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @IsString()
  @ApiProperty({
    example: 'Nasty',
    description: 'Имя пользователя',
  })
  name!: string;

  @IsString()
  @ApiProperty({
    example: 'password123',
    description: 'Пароль пользователя',
  })
  password!: string;
}