import { Migration } from '@mikro-orm/migrations';

export class Migration20260106125510 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "users" ("uid" serial primary key, "full_name" varchar(255) not null, "phone_number" varchar(255) not null, "password" varchar(255) not null, "preferred_channel" smallint not null default 0);`);
    this.addSql(`alter table "users" add constraint "users_phone_number_unique" unique ("phone_number");`);

    this.addSql(`create table "posts" ("pid" serial primary key, "title" varchar(255) not null, "content" text not null, "author_uid" int not null);`);

    this.addSql(`create table "notifications" ("id" serial primary key, "recipient_uid" int not null, "message" text not null, "channel" smallint not null, "is_read" boolean not null default false, "created_at" timestamptz not null);`);

    this.addSql(`create table "comments" ("cid" serial primary key, "sender_uid" int not null, "post_pid" int not null, "content" text not null, "created_at" timestamptz not null);`);

    this.addSql(`alter table "posts" add constraint "posts_author_uid_foreign" foreign key ("author_uid") references "users" ("uid") on update cascade;`);

    this.addSql(`alter table "notifications" add constraint "notifications_recipient_uid_foreign" foreign key ("recipient_uid") references "users" ("uid") on update cascade;`);

    this.addSql(`alter table "comments" add constraint "comments_sender_uid_foreign" foreign key ("sender_uid") references "users" ("uid") on update cascade;`);
    this.addSql(`alter table "comments" add constraint "comments_post_pid_foreign" foreign key ("post_pid") references "posts" ("pid") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "posts" drop constraint "posts_author_uid_foreign";`);

    this.addSql(`alter table "notifications" drop constraint "notifications_recipient_uid_foreign";`);

    this.addSql(`alter table "comments" drop constraint "comments_sender_uid_foreign";`);

    this.addSql(`alter table "comments" drop constraint "comments_post_pid_foreign";`);

    this.addSql(`drop table if exists "users" cascade;`);

    this.addSql(`drop table if exists "posts" cascade;`);

    this.addSql(`drop table if exists "notifications" cascade;`);

    this.addSql(`drop table if exists "comments" cascade;`);
  }

}
