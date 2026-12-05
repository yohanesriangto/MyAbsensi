import { Controller, Get, UseGuards } from '@nestjs/common';

import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiExtraModels,
  ApiOkResponse,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiServiceUnavailableResponse,
  ApiGatewayTimeoutResponse,
  getSchemaPath,
} from '@nestjs/swagger';

import {
  UserRole,
  DashboardAttendanceDto,
  DashboardEmployeeDto,
  EmployeeDashboardSummaryDto,
  EmployeeDashboardResponseDto,
  HrdDashboardSummaryDto,
  AttendanceTrendDto,
  DepartmentSummaryDto,
  HrdRecentAttendanceDto,
  HrdDashboardResponseDto,
} from '@app/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

import { RolesGuard } from '../auth/guards/roles.guard.js';

import { Roles } from '../auth/decorators/roles.decorator.js';

import { CurrentUser } from '../auth/decorators/current-user.decorator.js';

import { DashboardProxyService } from './dashboard.proxy.service.js';

const employeeExample = {
  id: 1,
  employeeId: 'EMP001',
  fullName: 'Budi Santoso',
  department: 'IT',
  position: 'Software Engineer',
};

const attendanceExample = {
  id: 1,
  employeeId: 1,
  attendanceDate: '2026-12-05',
  checkIn: '2026-12-05T01:00:00.000Z',
  photoUrl: '/api/attendances/1/photo',
  createdAt: '2026-12-05T01:00:00.000Z',
  updatedAt: '2026-12-05T01:00:00.000Z',
};

const employeeDashboardExample = {
  employee: employeeExample,

  attendanceDate: '2026-12-05',

  summary: {
    hasCheckedIn: true,
    status: 'CHECKED_IN',
    checkIn: '2026-12-05T01:00:00.000Z',
    monthlyAttendance: 5,
    lastAttendanceDate: '2026-12-05',
  },

  todayAttendance: attendanceExample,

  recentAttendances: [
    attendanceExample,
    {
      ...attendanceExample,
      id: 2,
      attendanceDate: '2026-12-04',
      checkIn: '2026-12-04T01:05:00.000Z',
      photoUrl: '/api/attendances/2/photo',
      createdAt: '2026-12-04T01:05:00.000Z',
      updatedAt: '2026-12-04T01:05:00.000Z',
    },
  ],
};

const hrdDashboardExample = {
  attendanceDate: '2026-12-05',

  summary: {
    totalEmployees: 5,
    activeEmployees: 4,
    inactiveEmployees: 1,
    checkedInToday: 3,
    notCheckedInToday: 1,
    attendanceRate: 75,
  },

  attendanceTrend: [
    { date: '2026-11-29', total: 0 },
    { date: '2026-11-30', total: 0 },
    { date: '2026-12-01', total: 4 },
    { date: '2026-12-02', total: 3 },
    { date: '2026-12-03', total: 4 },
    { date: '2026-12-04', total: 4 },
    { date: '2026-12-05', total: 3 },
  ],

  departmentSummary: [
    {
      department: 'IT',
      totalEmployees: 2,
      checkedIn: 2,
      notCheckedIn: 0,
      attendanceRate: 100,
    },
    {
      department: 'Finance',
      totalEmployees: 1,
      checkedIn: 1,
      notCheckedIn: 0,
      attendanceRate: 100,
    },
    {
      department: 'Marketing',
      totalEmployees: 1,
      checkedIn: 0,
      notCheckedIn: 1,
      attendanceRate: 0,
    },
  ],

  recentAttendances: [
    {
      id: 1,
      attendanceDate: '2026-12-05',
      checkIn: '2026-12-05T01:00:00.000Z',
      photoUrl: '/api/attendances/1/photo',
      employee: employeeExample,
    },
  ],
};

@ApiTags('Dashboard')
@ApiBearerAuth()
@ApiExtraModels(
  DashboardAttendanceDto,
  DashboardEmployeeDto,
  EmployeeDashboardSummaryDto,
  EmployeeDashboardResponseDto,
  HrdDashboardSummaryDto,
  AttendanceTrendDto,
  DepartmentSummaryDto,
  HrdRecentAttendanceDto,
  HrdDashboardResponseDto,
)
@ApiUnauthorizedResponse({
  description: 'Invalid or expired access token',
  schema: {
    example: {
      message: 'Unauthorized',
      statusCode: 401,
    },
  },
})
@ApiForbiddenResponse({
  description: 'Insufficient permissions',
  schema: {
    example: {
      message: 'Forbidden resource',
      error: 'Forbidden',
      statusCode: 403,
    },
  },
})
@ApiInternalServerErrorResponse({
  description: 'Internal server error',
  schema: {
    example: {
      message: 'Internal server error',
      statusCode: 500,
    },
  },
})
@ApiServiceUnavailableResponse({
  description: 'Dashboard microservice is unavailable',
  schema: {
    example: {
      message: 'Service unavailable',
      statusCode: 503,
    },
  },
})
@ApiGatewayTimeoutResponse({
  description: 'Microservice request timeout',
  schema: {
    example: {
      message: 'Gateway timeout',
      statusCode: 504,
    },
  },
})
@Controller('dashboard')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DashboardController {
  constructor(private readonly dashboardService: DashboardProxyService) {}

  @Get('employee')
  @Roles(UserRole.EMPLOYEE)
  @ApiOperation({
    summary: 'Get employee dashboard',
    description:
      'Retrieve employee profile, today attendance status, monthly attendance summary, and recent attendance history.',
  })
  @ApiOkResponse({
    description: 'Employee dashboard retrieved successfully',
    content: {
      'application/json': {
        schema: {
          $ref: getSchemaPath(EmployeeDashboardResponseDto),
        },
        examples: {
          checkedIn: {
            summary: 'Employee has checked in today',
            value: employeeDashboardExample,
          },
          notCheckedIn: {
            summary: 'Employee has not checked in today',
            value: {
              ...employeeDashboardExample,

              summary: {
                hasCheckedIn: false,
                status: 'NOT_CHECKED_IN',
                checkIn: null,
                monthlyAttendance: 4,
                lastAttendanceDate: '2026-12-04',
              },

              todayAttendance: null,

              recentAttendances:
                employeeDashboardExample.recentAttendances.slice(1),
            },
          },
          newEmployee: {
            summary: 'Employee has no attendance records',
            value: {
              ...employeeDashboardExample,

              summary: {
                hasCheckedIn: false,
                status: 'NOT_CHECKED_IN',
                checkIn: null,
                monthlyAttendance: 0,
                lastAttendanceDate: null,
              },

              todayAttendance: null,
              recentAttendances: [],
            },
          },
        },
      },
    },
  })
  getEmployeeDashboard(@CurrentUser('id') userId: number) {
    return this.dashboardService.getEmployeeDashboard(userId);
  }

  @Get('hrd')
  @Roles(UserRole.HRD)
  @ApiOperation({
    summary: 'Get HRD dashboard',
    description:
      'Retrieve employee statistics, today attendance rate, seven-day attendance trend, department summary, and recent attendance records. HRD only.',
  })
  @ApiOkResponse({
    description: 'HRD dashboard retrieved successfully',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(HrdDashboardResponseDto),
        },
      ],
      example: hrdDashboardExample,
    },
  })
  getHrdDashboard(@CurrentUser('id') userId: number) {
    return this.dashboardService.getHrdDashboard(userId);
  }
}
