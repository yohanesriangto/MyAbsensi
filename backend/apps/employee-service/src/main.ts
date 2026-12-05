import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { EmployeeServiceModule } from './employee-service.module.js';

async function bootstrap() {
  const port = Number(process.env.EMPLOYEE_SERVICE_PORT || 3002);

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    EmployeeServiceModule,
    {
      transport: Transport.TCP,
      options: {
        host: process.env.EMPLOYEE_SERVICE_HOST || '127.0.0.1',
        port,
      },
    },
  );

  await app.listen();

  console.log(`Employee Service running on port ${port}`);
}

bootstrap();
