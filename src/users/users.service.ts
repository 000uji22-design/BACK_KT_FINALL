import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';
import Post from '../news/news.entity.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
  ) {}

  async getUsers(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async findByName(name: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { name } });
  }

  async findById(id: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async clearRefreshToken(userId: string) {
    const user = await this.findById(userId);
    if (!user) return;
    user.refreshTokenHash = null;
    await this.usersRepository.save(user);
  }

  async saveRefreshToken(userId: string, tokenHash: string) {
    const user = await this.findById(userId);
    if (!user) return;
    user.refreshTokenHash = tokenHash;
    await this.usersRepository.save(user);
  }

  async getUser(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: { news: true },
    });
    if (!user) throw new NotFoundException('Не найден такой юзер');
    return user;
  }

  async createUser(name: string, password: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10); 
    const user = this.usersRepository.create({ 
        name, 
        password: hashedPassword
      });    
    return this.usersRepository.save(user);
  }

  async updateUser(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.getUser(id);
    Object.assign(user, dto);
    return this.usersRepository.save(user);
  }

  async deleteUser(id: string) {
    const user = await this.getUser(id);
    await this.usersRepository.remove(user);
    return user;
  }
  
}