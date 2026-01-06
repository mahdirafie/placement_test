import { Migration } from '@mikro-orm/migrations';

export class Migration20260106075753 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "post" ("pid" serial primary key, "title" varchar(255) not null, "content" text not null, "author_uid" int not null);`);

    this.addSql(`alter table "post" add constraint "post_author_uid_foreign" foreign key ("author_uid") references "users" ("uid") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "post" cascade;`);
  }

}
