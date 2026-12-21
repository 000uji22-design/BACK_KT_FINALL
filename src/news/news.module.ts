import { Module } from '@nestjs/common';
import { NewsService } from './news.service.js';
import { NewsController } from './news.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import News from './news.entity.js';
import { User } from '../users/user.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([News, User])],
  providers: [NewsService],
  controllers: [NewsController],
})
export class NewsModule {}