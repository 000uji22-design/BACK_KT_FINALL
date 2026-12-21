import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, type Relation } from "typeorm";
import type { User } from "../users/user.entity.js";

@Entity()
export default class News {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    title: string;

    @Column("text")
    content: string;

    @ManyToOne("User", (user: User) => user.news)
    author: Relation<User>;
}