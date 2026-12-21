import { Controller, Get, Param, Post, Patch, Body, Delete, UseGuards } from '@nestjs/common';
import { NewsService } from './news.service.js';
import { CreateNewsDto } from './dto/create-news.dto.js';
import { UpdateNewsDto } from './dto/update-news.dto.js';
import { AuthGuard } from '@nestjs/passport';
import { User } from '../auth/user.decorator.js';
import type { User as UserType } from '../users/users.types.js';
import { Roles } from '../auth/roles.decorator.js';
import { Role } from '../users/role.enum.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'; 

@ApiTags('News')
@Controller('news')
export class NewsController {
    constructor(private readonly newsService: NewsService) {}

    @Get()
    getNews() {
        return this.newsService.getNews();
    }

    @Get(":id")
    getNewsById(@Param("id") id: string) {
        return this.newsService.getNewsById(id);
    }

    @Post()
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    createNews(@Body() dto: CreateNewsDto, @User() user: UserType) {
        return this.newsService.createNews(dto, user.id);
    }

    @Patch(":id")
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    updateNews(
        @Param("id") id: string,
        @Body() dto: UpdateNewsDto,
        @User() user: UserType,
    ) {
        return this.newsService.updateNews(id, dto, user);
    }

    @Delete(":id")
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    deleteNews(@Param("id") id: string, @User() user: UserType) {
        return this.newsService.deleteNews(id, user);
    }
}