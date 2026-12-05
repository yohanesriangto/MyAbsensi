import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';

import { TypeOrmModule } from '@nestjs/typeorm';

import {
  DatabaseModule,
  AttendanceEntity,
  EmployeeEntity,
  UserEntity,
} from '@app/database';

import { AttendanceServiceController } from './attendance-service.controller.js';

import { AttendanceServiceService } from './attendance-service.service.js';

import { PhotoStorageService } from './services/photo-storage.service.js';

import { DashboardService } from './services/dashboard.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    DatabaseModule,

    TypeOrmModule.forFeature([AttendanceEntity, EmployeeEntity, UserEntity]),
  ],

  controllers: [AttendanceServiceController],

  providers: [AttendanceServiceService, PhotoStorageService, DashboardService],
})
export class AttendanceServiceModule {}
