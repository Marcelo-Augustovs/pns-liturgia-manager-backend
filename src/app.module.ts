// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { SacristiaModule } from './sacristia/sacristia.module';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { RolesGuard } from './auth/guards/roles.guard';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    // Carrega variáveis de ambiente do .env para todo o app
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Banco de dados — módulo global disponível em toda a aplicação
    PrismaModule,

    // Autenticação JWT + Passport
    AuthModule,

    // Módulos do inventário litúrgico
    SacristiaModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // ── Guards Globais ──────────────────────────────────────────────────────
    // JwtAuthGuard aplicado globalmente — rotas públicas usam @Public()
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    // RolesGuard aplicado globalmente — rotas sem @Roles() permitem qualquer auth
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}
