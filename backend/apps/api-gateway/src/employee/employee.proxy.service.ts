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

import {
  CreateEmployeeDto,
  UpdateEmployeeDto,
  QueryEmployeeDto,
} from '@app/common';

@Injectable()
export class EmployeeProxyService {
  constructor(
    @Inject('EMPLOYEE_SERVICE')
    private readonly employeeClient: ClientProxy,
  ) {}

  async create(dto: CreateEmployeeDto) {
    return this.sendRequest('employee_create', dto);
  }


  async findAll(query: QueryEmployeeDto) {
    return this.sendRequest('employee_find_all', query);
  }

  async findOne(id: number) {
    return this.sendRequest('employee_find_one', { id });
  }

  async update(id: number, dto: UpdateEmployeeDto) {
    return this.sendRequest('employee_update', { id, dto });
  }

  async deactivate(id: number) {
    return this.sendRequest('employee_deactivate', { id });
  }

  private async sendRequest(command: string, payload: unknown) {
    try {
      return await firstValueFrom(
        this.employeeClient.send({ cmd: command }, payload).pipe(timeout(5000)),
      );
    } catch (error) {
      this.handleRpcError(error);
    }
  }

  private handleRpcError(error: unknown): never {
    if (error instanceof TimeoutError) {
      throw new GatewayTimeoutException('Employee Service request timed out');
    }

    const rpcError = error as {
      statusCode?: number;
      message?: string;
      code?: string;
    } | null;

    if (rpcError?.code === 'ECONNREFUSED' || rpcError?.code === 'ECONNRESET') {
      throw new ServiceUnavailableException('Employee Service is unavailable');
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
