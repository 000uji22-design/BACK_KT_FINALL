import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity.js';
import { Role } from '../users/role.enum.js';
import News from './news.entity.js';
import { CreateNewsDto } from './dto/create-news.dto.js';
import { UpdateNewsDto } from './dto/update-news.dto.js';
import type { User as UserType } from '../users/users.types.js';

@Injectable()
export class NewsService {
    constructor(
        @InjectRepository(News)
        private readonly newsRepository: Repository<News>,

        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ) {}

    async getNews(): Promise<News[]> {
        return this.newsRepository.find({ relations: { author: true } });
    }

    async findByName(name: string): Promise<User | null> {
        return this.usersRepository.findOne({
            where: { name },
        });
    }

    async getNewsById(id: string): Promise<News> {
        const news = await this.newsRepository.findOne({
            where: { id },
            relations: { author: true },
        });
        if (!news) throw new NotFoundException('Новость не найдена');
        return news;
    }

    async createNews(dto: CreateNewsDto, userId: string): Promise<News> {
        const author = await this.usersRepository.findOne({ where: { id: userId } });
        if (!author) throw new NotFoundException('Пользователь не найден');

        const news = this.newsRepository.create({
            title: dto.title,
            content: dto.content,
            author,
        });

        return this.newsRepository.save(news);
    }

    async updateNews(id: string, dto: UpdateNewsDto, user: UserType): Promise<News> {
        const news = await this.getNewsById(id);
        if (news.author.id !== user.id && user.role !== Role.ADMIN) {
            throw new ForbiddenException('Вы не можете редактировать эту новость');
        }
        Object.assign(news, dto);
        return this.newsRepository.save(news);
    }

    async deleteNews(id: string, user: UserType): Promise<News> {
        const news = await this.getNewsById(id);
        if (news.author.id !== user.id && user.role !== Role.ADMIN) {
            throw new ForbiddenException('Вы не можете удалить эту новость');
        }
        await this.newsRepository.remove(news);
        return news;
    }
}