import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Extra fields ko remove kar dega (DTO safety)
      forbidNonWhitelisted: true, // Error dega agar koi extra field bheje
      transform: true, // Payload ko automatically DTO classes mein badal dega
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
