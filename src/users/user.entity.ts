import { Entity, PrimaryGeneratedColumn, Column, OneToMany, type Relation } from "typeorm";
import { Exclude } from "class-transformer";
import type News from "../news/news.entity.js";
import { Role } from "./role.enum.js";

@Entity("users")
export class User {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    name: string;

    @Exclude()
    @Column()
    password: string;

    @Column({ type: "int", nullable: true })
    age: number;

    @OneToMany("News", (news: News) => news.author)
    news: Relation<News[]>;

    @Column({ type: "enum", enum: Role, default: Role.USER })
    role: Role;

    @Exclude()
    @Column({ type: 'varchar', nullable: true })
    refreshTokenHash?: string | null;
}