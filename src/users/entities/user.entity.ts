import { Collection, Entity, OneToMany, PrimaryKey, Property } from "@mikro-orm/core";
import { Notification } from "../../notifications/entities/notification.entity";
import { Exclude } from "class-transformer";
import { Post } from "../../posts/entities/post.entity";

@Entity({tableName: 'users'})
export class User {
    @PrimaryKey({type: 'int', primary: true, autoincrement: true})
    uid?: number;

    @Property({nullable: false})
    fullName!: string;

    @Property({nullable: false, unique: true})
    phoneNumber!: string;

    @Property({nullable: false, hidden: true})
    password!: string;

    @OneToMany(() => Notification, notification => notification.recipient)
    receivedNotifications = new Collection<Notification>(this)

    @OneToMany(() => Post, post => post.author)
    writtenPosts = new Collection<Post>(this)
}