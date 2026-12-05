import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller.js';

import { AppService } from './app.service.js';

import { AuthModule } from './auth/auth.module.js';

import { EmployeeModule } from './employee/employee.module.js';

import { AttendanceModule } from './attendance/attendance.module.js';

import { DashboardModule } from './dashboard/dashboard.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    AuthModule,

    EmployeeModule,

    AttendanceModule,

    DashboardModule,
  ],

  controllers: [AppController],

  providers: [AppService],
})
export class AppModule {}
