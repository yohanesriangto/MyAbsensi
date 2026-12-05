import { Injectable, Inject, HttpException, HttpStatus } from '@nestjs/common';

import { ClientProxy } from '@nestjs/microservices';

import { firstValueFrom, timeout, TimeoutError } from 'rxjs';

@Injectable()
export class DashboardProxyService {
  constructor(
    @Inject('ATTENDANCE_SERVICE')
    private readonly attendanceClient: ClientProxy,
  ) {}

  async getEmployeeDashboard(userId: number) {
    return this.sendRequest('dashboard_employee', { userId });
  }

  async getHrdDashboard(userId: number) {
    return this.sendRequest('dashboard_hrd', { userId });
  }

  private async sendRequest<T = unknown>(
    command: string,
    payload: unknown,
    timeoutMs: number = 10000,
  ): Promise<T> {
    try {
      return await firstValueFrom(
        this.attendanceClient
          .send<T>({ cmd: command }, payload)
          .pipe(timeout(timeoutMs)),
      );
    } catch (error) {
      this.handleRpcError(error);
    }
  }

  private handleRpcError(error: unknown): never {
    if (error instanceof TimeoutError) {
      throw new HttpException(
        'Dashboard service request timeout',
        HttpStatus.GATEWAY_TIMEOUT,
      );
    }

    const rpcError = error as {
      statusCode?: number;
      message?: string;
      code?: string;
    } | null;

    if (rpcError?.code === 'ECONNREFUSED' || rpcError?.code === 'ECONNRESET') {
      throw new HttpException(
        'Attendance service is unavailable',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }

    if (
      typeof rpcError?.statusCode === 'number' &&
      rpcError.statusCode >= 400 &&
      rpcError.statusCode < 500
    ) {
      throw new HttpException(
        rpcError.message || 'Dashboard request failed',
        rpcError.statusCode,
      );
    }

    throw new HttpException(
      'Internal server error',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
