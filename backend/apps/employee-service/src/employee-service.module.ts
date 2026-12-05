import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DatabaseModule, UserEntity, EmployeeEntity } from '@app/database';

import { EmployeeServiceController } from './employee-service.controller.js';
import { EmployeeServiceService } from './employee-service.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    DatabaseModule,

    TypeOrmModule.forFeature([UserEntity, EmployeeEntity]),
  ],

  controllers: [EmployeeServiceController],

  providers: [EmployeeServiceService],
})
export class EmployeeServiceModule {}
