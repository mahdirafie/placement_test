import { Entity, ManyToOne, PrimaryKey, Property } from "@mikro-orm/core";
import { User } from "../../users/entities/user.entity";

@Entity({tableName: 'posts'})
export class Post {
    @PrimaryKey({type: 'int', primary: true, autoincrement: true})
    pid: number;

    @Property({type: 'string',nullable: false})
    title!: string;

    @Property({type: 'text', nullable: false})
    content!: string;

    @ManyToOne(() => User)
    author!: User;
}
