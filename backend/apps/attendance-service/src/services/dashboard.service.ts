import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { RpcException } from '@nestjs/microservices';

import { Repository, Between } from 'typeorm';

import { AttendanceEntity, EmployeeEntity, UserEntity } from '@app/database';

import { UserRole } from '@app/common';

import {
  getJakartaDate,
  getLastNDates,
} from '../utils/attendance-date.util.js';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(AttendanceEntity)
    private readonly attendanceRepository: Repository<AttendanceEntity>,

    @InjectRepository(EmployeeEntity)
    private readonly employeeRepository: Repository<EmployeeEntity>,

    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async getEmployeeDashboard(userId: number) {

    const employee = await this.getActiveEmployee(userId);


    const today = getJakartaDate();

    const [year, month] = today.split('-').map(Number);

    const startOfMonth = `${year}-${String(month).padStart(2, '0')}-01`;

    const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();

    const endOfMonth = `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;

    const [todayAttendance, monthlyAttendance, recentAttendances] =
      await Promise.all([
        this.attendanceRepository.findOne({
          where: {
            employeeId: employee.id,
            attendanceDate: today,
          },
        }),

        this.attendanceRepository.count({
          where: {
            employeeId: employee.id,

            attendanceDate: Between(startOfMonth, endOfMonth),
          },
        }),

        this.attendanceRepository.find({
          where: {
            employeeId: employee.id,
          },

          order: {
            attendanceDate: 'DESC',
            checkIn: 'DESC',
            id: 'DESC',
          },

          take: 5,
        }),
      ]);

    const lastAttendance = recentAttendances[0] ?? null;

    return {
      employee: {
        id: employee.id,

        employeeId: employee.user.employeeId,

        fullName: employee.fullName,

        department: employee.department,

        position: employee.position,
      },

      attendanceDate: today,

      summary: {
        hasCheckedIn: !!todayAttendance,

        status: todayAttendance ? 'CHECKED_IN' : 'NOT_CHECKED_IN',

        checkIn: todayAttendance?.checkIn ?? null,

        monthlyAttendance,

        lastAttendanceDate: lastAttendance?.attendanceDate ?? null,
      },

      todayAttendance: todayAttendance
        ? this.mapAttendance(todayAttendance)
        : null,

      recentAttendances: recentAttendances.map((attendance) =>
        this.mapAttendance(attendance),
      ),
    };
  }

  private async validateHrdAccount(userId: number): Promise<void> {
    if (!Number.isSafeInteger(userId) || userId <= 0) {
      throw new RpcException({
        statusCode: 401,
        message: 'Invalid user identity',
      });
    }

    const user = await this.userRepository.findOne({
      where: {
        id: userId,
        isActive: true,
      },
    });

    if (!user) {
      throw new RpcException({
        statusCode: 401,
        message: 'Unauthorized',
      });
    }

    if (user.role !== UserRole.HRD) {
      throw new RpcException({
        statusCode: 403,
        message: 'HRD account is required',
      });
    }
  }

  private async getEmployeeStatistics() {
    const result = await this.employeeRepository
      .createQueryBuilder('employee')

      .innerJoin('employee.user', 'user')

      .select('COUNT(employee.id)', 'totalEmployees')

      .addSelect(
        `SUM(
        CASE
          WHEN user.isActive = 1 THEN 1
          ELSE 0
        END
      )`,
        'activeEmployees',
      )

      .where('user.role = :role', {
        role: UserRole.EMPLOYEE,
      })

      .getRawOne<{
        totalEmployees: string;
        activeEmployees: string | null;
      }>();

    const totalEmployees = Number(result?.totalEmployees ?? 0);

    const activeEmployees = Number(result?.activeEmployees ?? 0);

    return {
      totalEmployees,

      activeEmployees,

      inactiveEmployees: totalEmployees - activeEmployees,
    };
  }

  private async getTodayAttendanceCount(today: string): Promise<number> {
    return this.attendanceRepository
      .createQueryBuilder('attendance')

      .innerJoin('attendance.employee', 'employee')

      .innerJoin('employee.user', 'user')

      .where('attendance.attendanceDate = :today', { today })

      .andWhere('user.isActive = :isActive', { isActive: true })

      .andWhere('user.role = :role', {
        role: UserRole.EMPLOYEE,
      })

      .getCount();
  }

  private async getAttendanceTrend(dates: string[]) {
    const startDate = dates[0];

    const endDate = dates[dates.length - 1];

    const results = await this.attendanceRepository
      .createQueryBuilder('attendance')

      .select('attendance.attendanceDate', 'date')

      .addSelect('COUNT(attendance.id)', 'total')

      .where('attendance.attendanceDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      })

      .groupBy('attendance.attendanceDate')

      .orderBy('attendance.attendanceDate', 'ASC')

      .getRawMany<{
        date: string;
        total: string;
      }>();

    const attendanceMap = new Map(
      results.map((item) => [item.date, Number(item.total)]),
    );

    return dates.map((date) => ({
      date,

      total: attendanceMap.get(date) ?? 0,
    }));
  }

  private async getDepartmentSummary(today: string) {
    const results = await this.employeeRepository
      .createQueryBuilder('employee')

      .innerJoin('employee.user', 'user')

      .leftJoin(
        'employee.attendances',
        'attendance',
        'attendance.attendanceDate = :today',
        { today },
      )

      .select('employee.department', 'department')

      .addSelect('COUNT(DISTINCT employee.id)', 'totalEmployees')

      .addSelect('COUNT(DISTINCT attendance.employeeId)', 'checkedIn')

      .where('user.isActive = :isActive', { isActive: true })

      .andWhere('user.role = :role', {
        role: UserRole.EMPLOYEE,
      })

      .groupBy('employee.department')

      .orderBy('employee.department', 'ASC')

      .getRawMany<{
        department: string;
        totalEmployees: string;
        checkedIn: string;
      }>();

    return results.map((item) => {
      const totalEmployees = Number(item.totalEmployees);

      const checkedIn = Number(item.checkedIn);

      const notCheckedIn = totalEmployees - checkedIn;

      const attendanceRate =
        totalEmployees > 0
          ? Number(((checkedIn / totalEmployees) * 100).toFixed(2))
          : 0;

      return {
        department: item.department,

        totalEmployees,

        checkedIn,

        notCheckedIn,

        attendanceRate,
      };
    });
  }

  private async getRecentAttendances(today: string) {
    const attendances = await this.attendanceRepository.find({
      where: {
        attendanceDate: today,

        employee: {
          user: {
            role: UserRole.EMPLOYEE,
            isActive: true,
          },
        },
      },

      relations: {
        employee: {
          user: true,
        },
      },

      order: {
        checkIn: 'DESC',
        id: 'DESC',
      },

      take: 5,
    });

    return attendances.map((attendance) => ({
      id: attendance.id,

      attendanceDate: attendance.attendanceDate,

      checkIn: attendance.checkIn,

      photoUrl: `/api/attendances/${attendance.id}/photo`,

      employee: {
        id: attendance.employee.id,

        employeeId: attendance.employee.user.employeeId,

        fullName: attendance.employee.fullName,

        department: attendance.employee.department,

        position: attendance.employee.position,
      },
    }));
  }

  async getHrdDashboard(userId: number) {

    await this.validateHrdAccount(userId);

    const now = new Date();

    const today = getJakartaDate(now);

    const lastSevenDates = getLastNDates(7, now);

    const [
      employeeStatistics,
      checkedInToday,
      attendanceTrend,
      departmentSummary,
      recentAttendances,
    ] = await Promise.all([
      this.getEmployeeStatistics(),

      this.getTodayAttendanceCount(today),

      this.getAttendanceTrend(lastSevenDates),

      this.getDepartmentSummary(today),

      this.getRecentAttendances(today),
    ]);

    const { totalEmployees, activeEmployees, inactiveEmployees } =
      employeeStatistics;

    const notCheckedInToday = activeEmployees - checkedInToday;

    const attendanceRate =
      activeEmployees > 0
        ? Number(((checkedInToday / activeEmployees) * 100).toFixed(2))
        : 0;

    return {
      attendanceDate: today,

      summary: {
        totalEmployees,

        activeEmployees,

        inactiveEmployees,

        checkedInToday,

        notCheckedInToday,

        attendanceRate,
      },

      attendanceTrend,

      departmentSummary,

      recentAttendances,
    };
  }

  private async getActiveEmployee(userId: number): Promise<EmployeeEntity> {
    if (!Number.isSafeInteger(userId) || userId <= 0) {
      throw new RpcException({
        statusCode: 401,
        message: 'Invalid user identity',
      });
    }

    const employee = await this.employeeRepository.findOne({
      where: {
        userId,

        user: {
          isActive: true,
          role: UserRole.EMPLOYEE,
        },
      },

      relations: {
        user: true,
      },
    });

    if (!employee) {
      throw new RpcException({
        statusCode: 403,
        message: 'Active employee account is required',
      });
    }

    return employee;
  }

  private mapAttendance(attendance: AttendanceEntity) {
    return {
      id: attendance.id,

      employeeId: attendance.employeeId,

      attendanceDate: attendance.attendanceDate,

      checkIn: attendance.checkIn,

      photoUrl: `/api/attendances/${attendance.id}/photo`,

      createdAt: attendance.createdAt,

      updatedAt: attendance.updatedAt,
    };
  }
}
