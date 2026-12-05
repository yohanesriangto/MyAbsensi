import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  app.setGlobalPrefix('api');

  app.enableCors({
    origin: configService.get('FRONTEND_URL', 'http://localhost:5173'),
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = configService.get<number>('API_GATEWAY_PORT', 3000);

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Absensi WFH API')
    .setDescription(
      'WFH Attendance & Employee Monitoring System API Documentation',
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .addTag('Authentication')
    .addTag('Employees')
    .addTag('Attendance')
    .addTag('Dashboard')
    .addTag('Health Check')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
      filter: true,
      displayRequestDuration: true,
    },
  });

  await app.listen(Number(port));

  console.log(`API Gateway running at http://localhost:${port}/api`);
}

bootstrap();
