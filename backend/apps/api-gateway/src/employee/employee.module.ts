import { Module } from '@nestjs/common';

import { ClientsModule, Transport } from '@nestjs/microservices';

import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthModule } from '../auth/auth.module.js';

import { EmployeeController } from './employee.controller.js';
import { EmployeeProxyService } from './employee.proxy.service.js';

@Module({
  imports: [
    AuthModule,

    ClientsModule.registerAsync([
      {
        name: 'EMPLOYEE_SERVICE',

        imports: [ConfigModule],

        inject: [ConfigService],

        useFactory: (config: ConfigService) => ({
          transport: Transport.TCP,

          options: {
            host: config.get<string>('EMPLOYEE_SERVICE_HOST', '127.0.0.1'),

            port: Number(config.get('EMPLOYEE_SERVICE_PORT', 3002)),
          },
        }),
      },
    ]),
  ],

  controllers: [EmployeeController],

  providers: [EmployeeProxyService],

  exports: [EmployeeProxyService, ClientsModule],
})
export class EmployeeModule {}
