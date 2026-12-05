import {
  Injectable,
  Inject,
  HttpException,
  InternalServerErrorException,
  ServiceUnavailableException,
  GatewayTimeoutException,
} from '@nestjs/common';

import { ClientProxy } from '@nestjs/microservices';

import { firstValueFrom, timeout, TimeoutError } from 'rxjs';

import type {
  CreateAttendancePayload,
  QueryMyAttendanceDto,
  QueryAttendanceDto,
  GetAttendancePhotoPayload,
} from '@app/common';

@Injectable()
export class AttendanceProxyService {
  constructor(
    @Inject('ATTENDANCE_SERVICE')
    private readonly attendanceClient: ClientProxy,
  ) {}

  async createAttendance(payload: CreateAttendancePayload) {
    return this.sendRequest('attendance_create', payload, 15000);
  }

  async getTodayAttendance(userId: number) {
    return this.sendRequest('attendance_today', { userId });
  }

  async findMyHistory(userId: number, query: QueryMyAttendanceDto) {
    return this.sendRequest('attendance_find_my_history', {
      userId,
      query,
    });
  }

  async findAll(query: QueryAttendanceDto) {
    return this.sendRequest('attendance_find_all', query);
  }

  async findOne(id: number) {
    return this.sendRequest('attendance_find_one', { id });
  }

  async getAttendancePhoto(payload: GetAttendancePhotoPayload): Promise<{
    base64: string;
    mimeType: string;
  }> {
    return this.sendRequest('attendance_get_photo', payload, 15000);
  }

  private async sendRequest<T = unknown>(
    command: string,
    payload: unknown,
    timeoutMs: number = 5000,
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
      throw new GatewayTimeoutException('Attendance Service request timed out');
    }

    const rpcError = error as {
      statusCode?: number;
      message?: string;
      code?: string;
    } | null;

    if (rpcError?.code === 'ECONNREFUSED' || rpcError?.code === 'ECONNRESET') {
      throw new ServiceUnavailableException(
        'Attendance Service is unavailable',
      );
    }

    const statusCode = rpcError?.statusCode;

    if (
      typeof statusCode === 'number' &&
      statusCode >= 400 &&
      statusCode < 500
    ) {
      throw new HttpException(
        rpcError?.message ?? 'Request failed',
        statusCode,
      );
    }

    throw new InternalServerErrorException('Internal server error');
  }
}
