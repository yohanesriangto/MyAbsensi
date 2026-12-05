import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AttendanceServiceModule } from './attendance-service.module.js';

async function bootstrap() {
  const port = Number(process.env.ATTENDANCE_SERVICE_PORT || 3003);

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AttendanceServiceModule,
    {
      transport: Transport.TCP,
      options: {
        host: process.env.ATTENDANCE_SERVICE_HOST || '127.0.0.1',
        port,
      },
    },
  );

  await app.listen();

  console.log(`Attendance Service running on port ${port}`);
}

bootstrap();
