import { Module } from '@nestjs/common';

import { ConfigModule, ConfigService } from '@nestjs/config';

import { ClientsModule, Transport } from '@nestjs/microservices';

import { AuthModule } from '../auth/auth.module.js';

import { AttendanceController } from './attendance.controller.js';

import { AttendanceProxyService } from './attendance.proxy.service.js';

@Module({
  imports: [
    AuthModule,

    ClientsModule.registerAsync([
      {
        name: 'ATTENDANCE_SERVICE',

        imports: [ConfigModule],

        inject: [ConfigService],

        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,

          options: {
            host: configService.get<string>(
              'ATTENDANCE_SERVICE_HOST',
              '127.0.0.1',
            ),

            port: Number(configService.get('ATTENDANCE_SERVICE_PORT', 3003)),
          },
        }),
      },
    ]),
  ],

  controllers: [AttendanceController],

  providers: [AttendanceProxyService],

  exports: [AttendanceProxyService, ClientsModule],
})
export class AttendanceModule {}
