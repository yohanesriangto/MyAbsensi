import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { AuthServiceModule } from './auth-service.module.js';
import 'dotenv/config';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AuthServiceModule,
    {
      transport: Transport.TCP,
      options: {
        host: process.env.AUTH_SERVICE_HOST || '127.0.0.1',
        port: Number(process.env.AUTH_SERVICE_PORT || 3001),
      },
    },
  );

  await app.listen();

  const config = app.get(ConfigService);

  console.log(
    `Auth Service running on port ${config.get('AUTH_SERVICE_PORT', 3001)}`,
  );
}

bootstrap();
