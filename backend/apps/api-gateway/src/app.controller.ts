import { Controller, Get, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { timeout } from 'rxjs';

@Controller()
export class AppController {
  constructor(
    @Inject('AUTH_SERVICE')
    private readonly authClient: ClientProxy,

    @Inject('EMPLOYEE_SERVICE')
    private readonly employeeClient: ClientProxy,

    @Inject('ATTENDANCE_SERVICE')
    private readonly attendanceClient: ClientProxy,
  ) {}

  @Get('health')
  healthCheck() {
    return {
      service: 'api-gateway',
      status: 'running',
      message: 'Absensi API Gateway is healthy',
    };
  }

  @Get('health/auth')
  authHealthCheck() {
    return this.authClient.send({ cmd: 'auth_health' }, {}).pipe(timeout(5000));
  }

  @Get('health/employee')
  employeeHealthCheck() {
    return this.employeeClient
      .send({ cmd: 'employee_health' }, {})
      .pipe(timeout(5000));
  }

  @Get('health/attendance')
  attendanceHealthCheck() {
    return this.attendanceClient
      .send({ cmd: 'attendance_health' }, {})
      .pipe(timeout(5000));
  }
}
