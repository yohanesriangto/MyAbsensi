import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module.js';

import { AttendanceModule } from '../attendance/attendance.module.js';

import { DashboardController } from './dashboard.controller.js';

import { DashboardProxyService } from './dashboard.proxy.service.js';

@Module({
  imports: [AuthModule, AttendanceModule],

  controllers: [DashboardController],

  providers: [DashboardProxyService],
})
export class DashboardModule {}
