import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { RpcException } from '@nestjs/microservices';

import { Repository, QueryFailedError } from 'typeorm';

import { AttendanceEntity, EmployeeEntity, UserEntity } from '@app/database';

import { UserRole } from '@app/common';

import type { CreateAttendancePayload } from '@app/common';

import { PhotoStorageService } from './services/photo-storage.service.js';

import { getJakartaDate } from './utils/attendance-date.util.js';

import type { QueryMyAttendanceDto } from '@app/common';

import type { QueryAttendanceDto } from '@app/common';

import type { GetAttendancePhotoPayload } from '@app/common';


@Injectable()
export class AttendanceServiceService {
  constructor(
    @InjectRepository(AttendanceEntity)
    private readonly attendanceRepository: Repository<AttendanceEntity>,

    @InjectRepository(EmployeeEntity)
    private readonly employeeRepository: Repository<EmployeeEntity>,

    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,

    private readonly photoStorageService: PhotoStorageService,
  ) {}

  private validateDateRange(startDate?: string, endDate?: string): void {
    if (startDate && endDate && startDate > endDate) {
      throw new RpcException({
        statusCode: 400,
        message: 'Start date cannot be greater than end date',
      });
    }
  }

  private mapAttendanceWithEmployee(attendance: AttendanceEntity) {
    const employee = attendance.employee;
    const user = employee.user;

    return {
      ...this.mapAttendance(attendance),

      employee: {
        id: employee.id,

        userId: user.id,

        employeeId: user.employeeId,

        fullName: employee.fullName,

        email: user.email,

        department: employee.department,

        position: employee.position,

        isActive: user.isActive,
      },
    };
  }

  getHealth() {
    return {
      service: 'attendance-service',
      status: 'running',
      message: 'Attendance Service is healthy',
    };
  }

  async getAttendancePhoto(payload: GetAttendancePhotoPayload) {
    const { attendanceId, userId } = payload;

    if (!Number.isSafeInteger(attendanceId) || attendanceId <= 0) {
      throw new RpcException({
        statusCode: 400,
        message: 'Invalid attendance ID',
      });
    }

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

    const attendance = await this.attendanceRepository.findOne({
      where: {
        id: attendanceId,
      },

      relations: {
        employee: true,
      },
    });

    if (!attendance) {
      throw new RpcException({
        statusCode: 404,
        message: 'Attendance not found',
      });
    }

    const isHrd = user.role === UserRole.HRD;

    const isOwner =
      user.role === UserRole.EMPLOYEE && attendance.employee.userId === user.id;

    if (!isHrd && !isOwner) {
      throw new RpcException({
        statusCode: 403,
        message: 'You do not have permission to access this photo',
      });
    }

    return this.photoStorageService.getPhoto(attendance.photoPath);
  }

  async findAll(query: QueryAttendanceDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const skip = (page - 1) * limit;

    this.validateDateRange(query.startDate, query.endDate);

    const queryBuilder = this.attendanceRepository
      .createQueryBuilder('attendance')
      .innerJoinAndSelect('attendance.employee', 'employee')
      .innerJoinAndSelect('employee.user', 'user');

    if (query.startDate) {
      queryBuilder.andWhere('attendance.attendanceDate >= :startDate', {
        startDate: query.startDate,
      });
    }

    if (query.endDate) {
      queryBuilder.andWhere('attendance.attendanceDate <= :endDate', {
        endDate: query.endDate,
      });
    }

    if (query.search?.trim()) {
      queryBuilder.andWhere(
        `(
        employee.fullName LIKE :search
        OR user.employeeId LIKE :search
        OR user.email LIKE :search
      )`,
        {
          search: `%${query.search.trim()}%`,
        },
      );
    }

    if (query.department?.trim()) {
      queryBuilder.andWhere('employee.department = :department', {
        department: query.department.trim(),
      });
    }

    if (query.employeeId?.trim()) {
      queryBuilder.andWhere('user.employeeId = :employeeId', {
        employeeId: query.employeeId.trim().toUpperCase(),
      });
    }

    queryBuilder
      .orderBy('attendance.attendanceDate', 'DESC')
      .addOrderBy('attendance.checkIn', 'DESC')
      .addOrderBy('attendance.id', 'DESC')
      .skip(skip)
      .take(limit);

    const [attendances, total] = await queryBuilder.getManyAndCount();

    return {
      data: attendances.map((attendance) =>
        this.mapAttendanceWithEmployee(attendance),
      ),

      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new RpcException({
        statusCode: 400,
        message: 'Invalid attendance ID',
      });
    }

    const attendance = await this.attendanceRepository.findOne({
      where: {
        id,
      },

      relations: {
        employee: {
          user: true,
        },
      },
    });

    if (!attendance) {
      throw new RpcException({
        statusCode: 404,
        message: 'Attendance not found',
      });
    }

    return {
      data: this.mapAttendanceWithEmployee(attendance),
    };
  }

  async findMyHistory(userId: number, query: QueryMyAttendanceDto) {
    const employee = await this.getActiveEmployee(userId);
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    this.validateDateRange(query.startDate, query.endDate);

    const queryBuilder = this.attendanceRepository
      .createQueryBuilder('attendance')
      .where('attendance.employeeId = :employeeId', {
        employeeId: employee.id,
      });

    if (query.startDate) {
      queryBuilder.andWhere('attendance.attendanceDate >= :startDate', {
        startDate: query.startDate,
      });
    }

    if (query.endDate) {
      queryBuilder.andWhere('attendance.attendanceDate <= :endDate', {
        endDate: query.endDate,
      });
    }

    queryBuilder
      .orderBy('attendance.attendanceDate', 'DESC')
      .addOrderBy('attendance.id', 'DESC')
      .skip(skip)
      .take(limit);

    const [attendances, total] = await queryBuilder.getManyAndCount();

    return {
      data: attendances.map((attendance) => this.mapAttendance(attendance)),

      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getTodayAttendance(userId: number) {
    const employee = await this.getActiveEmployee(userId);
    const attendanceDate = getJakartaDate();
    const attendance = await this.attendanceRepository.findOne({
      where: {
        employeeId: employee.id,
        attendanceDate,
      },
    });

    return {
      attendanceDate,

      hasCheckedIn: !!attendance,

      status: attendance ? 'CHECKED_IN' : 'NOT_CHECKED_IN',

      data: attendance ? this.mapAttendance(attendance) : null,
    };
  }

  async createAttendance(payload: CreateAttendancePayload) {
    const employee = await this.getActiveEmployee(payload.userId);
    this.validateLocation(payload);
    const checkIn = new Date();
    const attendanceDate = getJakartaDate(checkIn);
    const existingAttendance = await this.attendanceRepository.findOne({
      where: {
        employeeId: employee.id,
        attendanceDate,
      },
    });

    if (existingAttendance) {
      throw new RpcException({
        statusCode: 409,
        message: 'You have already checked in today',
      });
    }

    if (!payload.photo) {
      throw new RpcException({
        statusCode: 400,
        message: 'Attendance photo is required',
      });
    }

    const photoPath = await this.photoStorageService.saveAttendancePhoto(
      payload.photo.base64,
      payload.photo.mimeType,
      attendanceDate,
    );

    let savedAttendance: AttendanceEntity;

    try {

      const attendance = this.attendanceRepository.create({
        employeeId: employee.id,

        attendanceDate,

        checkIn,

        photoPath,

        latitude: payload.latitude.toFixed(8),

        longitude: payload.longitude.toFixed(8),

        locationAccuracy: payload.locationAccuracy,
      });

      savedAttendance = await this.attendanceRepository.save(attendance);
    } catch (error) {
      await this.photoStorageService.deletePhoto(photoPath);
     if (error instanceof QueryFailedError) {
        const driverError = error.driverError as {
          code?: string;
        };

        if (driverError.code === 'ER_DUP_ENTRY') {
          throw new RpcException({
            statusCode: 409,
            message: 'You have already checked in today',
          });
        }
      }

      throw new RpcException({
        statusCode: 500,
        message: 'Failed to create attendance',
      });
    }

    return {
      message: 'Attendance created successfully',

      data: this.mapAttendance(savedAttendance),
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

  private validateLocation(payload: CreateAttendancePayload): void {
    const { latitude, longitude, locationAccuracy } = payload;

    if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
      throw new RpcException({
        statusCode: 400,
        message: 'Invalid latitude',
      });
    }

    if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
      throw new RpcException({
        statusCode: 400,
        message: 'Invalid longitude',
      });
    }

    if (
      !Number.isFinite(locationAccuracy) ||
      locationAccuracy < 0 ||
      locationAccuracy > 3.402823466e38
    ) {
      throw new RpcException({
        statusCode: 400,
        message: 'Invalid location accuracy',
      });
    }
  }

  private mapAttendance(attendance: AttendanceEntity) {
    return {
      id: attendance.id,

      employeeId: attendance.employeeId,

      attendanceDate: attendance.attendanceDate,

      checkIn: attendance.checkIn,

      latitude: Number(attendance.latitude),

      longitude: Number(attendance.longitude),

      locationAccuracy: attendance.locationAccuracy,

      photoUrl: `/api/attendances/${attendance.id}/photo`,

      createdAt: attendance.createdAt,

      updatedAt: attendance.updatedAt,
    };
  }
}
