// src/auth/guards/jwt-auth.guard.ts
import { Injectable, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {
    // Verifica se a rota está marcada como pública (@Public())
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, info: any) {
    if (err || !user) {
      let message = 'Acesso não autorizado. Token ausente ou inválido.';

      if (info?.name === 'TokenExpiredError') {
        message = 'Sessão expirada. Faça login novamente.';
      } else if (info?.name === 'JsonWebTokenError') {
        message = 'Token inválido.';
      }

      throw err || new UnauthorizedException(message);
    }
    return user;
  }
}
