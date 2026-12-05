import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserEntity } from './entities/user.entities.js';
import { EmployeeEntity } from './entities/employee.entitites.js';
import { AttendanceEntity } from './entities/attandance.entities.js';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',

        host: config.getOrThrow<string>('DB_HOST'),

        port: Number(config.get('DB_PORT', 3306)),

        username: config.getOrThrow<string>('DB_USERNAME'),

        password: config.get<string>('DB_PASSWORD', ''),

        database: config.getOrThrow<string>('DB_DATABASE'),

        entities: [UserEntity, EmployeeEntity, AttendanceEntity],

        autoLoadEntities: true,

        synchronize: false,

        logging: config.get('NODE_ENV') === 'development',

        charset: 'utf8mb4',

        timezone: '+07:00',

        retryAttempts: 3,

        retryDelay: 3000,
      }),
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
