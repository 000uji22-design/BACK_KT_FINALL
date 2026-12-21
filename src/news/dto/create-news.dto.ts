import { IsString, MaxLength, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateNewsDto {
    @IsString()
    @MinLength(5)
    @MaxLength(150)
    @ApiProperty({
        example: "Открытие нового парка в центре города",
        description: "Заголовок новости"
    })
    title!: string;

    @IsString()
    @MinLength(10)
    @MaxLength(5000)
    @ApiProperty({
        example: "Сегодня состоялось торжественное открытие...",
        description: "Текст новости"
    })
    content!: string;
}