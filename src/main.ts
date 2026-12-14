// src/main.ts
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const logger = new Logger('Bootstrap');

  // Permite envio de imagens (URL ou Data URL redimensionada) na edição de itens
  app.useBodyParser('json', { limit: '5mb' });

  // ─────────────────────────────────────────────────────────────────────────
  // CORS RESTRITO — Baseado em variável de ambiente FRONTEND_URL
  // NÃO utiliza wildcard (*). Valida origem dinamicamente.
  // ─────────────────────────────────────────────────────────────────────────
  const allowedOrigins = [
    process.env.FRONTEND_URL || 'http://localhost:3000',
    'http://localhost:3001',
  ];

  app.enableCors({
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
      // Permite requisições sem origin (ex: Postman, mobile apps nativos, SSR)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        logger.warn(`CORS bloqueou requisição de origem: ${origin}`);
        callback(new Error('Acesso bloqueado por política de CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // ─────────────────────────────────────────────────────────────────────────
  // Prefixo global da API
  // ─────────────────────────────────────────────────────────────────────────
  app.setGlobalPrefix('api/v1');

  // ─────────────────────────────────────────────────────────────────────────
  // Validação global de DTOs com class-validator
  // whitelist: remove campos não declarados no DTO
  // forbidNonWhitelisted: rejeita requisições com campos extras
  // ─────────────────────────────────────────────────────────────────────────
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ─────────────────────────────────────────────────────────────────────────
  // Filtro global de exceções (resposta padronizada em erros)
  // ─────────────────────────────────────────────────────────────────────────
  app.useGlobalFilters(new HttpExceptionFilter());

  // ─────────────────────────────────────────────────────────────────────────
  // Interceptor global de resposta (envelope { data, meta, statusCode })
  // ─────────────────────────────────────────────────────────────────────────
  app.useGlobalInterceptors(new ResponseInterceptor());

  const port = process.env.PORT || 3001;
  await app.listen(port);

  logger.log(`🚀 PNS Liturgia Manager API rodando em: http://localhost:${port}/api/v1`);
  logger.log(`📡 Origens CORS permitidas: ${allowedOrigins.join(', ')}`);
  logger.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
}

bootstrap();
