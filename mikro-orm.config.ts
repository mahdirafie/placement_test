import { SqlHighlighter } from '@mikro-orm/sql-highlighter';
import { Logger } from '@nestjs/common';
import { PostgreSqlDriver, Options } from '@mikro-orm/postgresql';

const logger = new Logger('MikroORM');

const config: Options = {
  driver: PostgreSqlDriver,
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  dbName: process.env.DB_NAME || 'notification_system',
  debug: process.env.NODE_ENV === 'development',
  logger: (message: string) => logger.debug(message),
  highlighter: new SqlHighlighter(),
  entities: ['./dist/**/*.entity.js'],
  entitiesTs: ['./src/**/*.entity.ts'],
  allowGlobalContext: true,
  migrations: {
    path: './dist/migrations',
    pathTs: './src/migrations',
    glob: '!(*.d).{js,ts}',
  },
  seeder: {
    path: './dist/seeders',
    pathTs: './src/seeders',
  },
};

export default config;