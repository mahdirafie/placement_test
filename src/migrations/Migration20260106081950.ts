import { Migration } from '@mikro-orm/migrations';

export class Migration20260106081950 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "posts" ("pid" serial primary key, "title" varchar(255) not null, "content" text not null, "author_uid" int not null);`);

    this.addSql(`create table "comments" ("cid" serial primary key, "sender_uid" int not null, "post_pid" int not null, "content" text not null, "created_at" timestamptz not null);`);

    this.addSql(`alter table "posts" add constraint "posts_author_uid_foreign" foreign key ("author_uid") references "users" ("uid") on update cascade;`);

    this.addSql(`alter table "comments" add constraint "comments_sender_uid_foreign" foreign key ("sender_uid") references "users" ("uid") on update cascade;`);
    this.addSql(`alter table "comments" add constraint "comments_post_pid_foreign" foreign key ("post_pid") references "posts" ("pid") on update cascade;`);

    this.addSql(`drop table if exists "post" cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "comments" drop constraint "comments_post_pid_foreign";`);

    this.addSql(`create table "post" ("pid" serial primary key, "title" varchar(255) not null, "content" text not null, "author_uid" int not null);`);

    this.addSql(`alter table "post" add constraint "post_author_uid_foreign" foreign key ("author_uid") references "users" ("uid") on update cascade;`);

    this.addSql(`drop table if exists "posts" cascade;`);

    this.addSql(`drop table if exists "comments" cascade;`);
  }

}
