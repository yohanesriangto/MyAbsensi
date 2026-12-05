import 'dotenv/config';
import { DataSource } from 'typeorm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { UserEntity } from './entities/user.entities.js';
import { EmployeeEntity } from './entities/employee.entitites.js';
import { AttendanceEntity } from './entities/attandance.entities.js';

const currentDir = dirname(fileURLToPath(import.meta.url));

export const AppDataSource = new DataSource({
  type: 'mysql',

  host: process.env.DB_HOST || '127.0.0.1',

  port: Number(process.env.DB_PORT || 3306),

  username: process.env.DB_USERNAME || 'root',

  password: process.env.DB_PASSWORD || '',

  database: process.env.DB_DATABASE || 'wfh_attendance',

  entities: [UserEntity, EmployeeEntity, AttendanceEntity],

  migrations: [join(currentDir, 'migrations', '*.{ts,js}')],

  migrationsTableName: 'migrations',

  synchronize: false,

  logging: process.env.NODE_ENV === 'development',

  charset: 'utf8mb4',

  timezone: '+07:00',
});
