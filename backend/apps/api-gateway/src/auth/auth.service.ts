import {
  Injectable,
  Inject,
  HttpException,
  HttpStatus,
  ServiceUnavailableException,
  GatewayTimeoutException,
} from '@nestjs/common';

import { ClientProxy } from '@nestjs/microservices';

import { firstValueFrom, timeout, TimeoutError } from 'rxjs';

import { LoginDto } from '@app/common';

@Injectable()
export class AuthService {
  constructor(
    @Inject('AUTH_SERVICE')
    private readonly authClient: ClientProxy,
  ) {}

  async login(loginDto: LoginDto) {
    try {
      return await firstValueFrom(
        this.authClient
          .send({ cmd: 'auth_login' }, loginDto)
          .pipe(timeout(5000)),
      );
    } catch (error) {
      this.handleRpcError(error);
    }
  }

  async getProfile(userId: number) {
    try {
      return await firstValueFrom(
        this.authClient
          .send({ cmd: 'auth_profile' }, { userId })
          .pipe(timeout(5000)),
      );
    } catch (error) {
      this.handleRpcError(error);
    }
  }
  
  private handleRpcError(error: unknown): never {
    if (error instanceof TimeoutError) {
      throw new GatewayTimeoutException('Auth Service request timed out');
    }

    const rpcError = error as {
      statusCode?: number;
      message?: string;
      code?: string;
    } | null;

    if (rpcError?.code === 'ECONNREFUSED' || rpcError?.code === 'ECONNRESET') {
      throw new ServiceUnavailableException('Auth Service is unavailable');
    }

    const statusCode = rpcError?.statusCode;

    if (
      typeof statusCode === 'number' &&
      statusCode >= 400 &&
      statusCode < 500
    ) {
      throw new HttpException(
        rpcError?.message ?? 'Authentication failed',
        statusCode,
      );
    }

    throw new HttpException(
      'Internal server error',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
