import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RpcException } from '@nestjs/microservices';

import { Repository, DataSource, QueryFailedError } from 'typeorm';

import bcrypt from 'bcrypt';

import { UserEntity, EmployeeEntity } from '@app/database';

import {
  CreateEmployeeDto,
  UpdateEmployeeDto,
  QueryEmployeeDto,
  UserRole,
} from '@app/common';

@Injectable()
export class EmployeeServiceService {
  constructor(
    @InjectRepository(EmployeeEntity)
    private readonly employeeRepository: Repository<EmployeeEntity>,

    private readonly dataSource: DataSource,
  ) {}

    getHealth() {
    return {
      service: 'employee-service',
      status: 'running',
      message: 'Employee Service is healthy',
    };
  }

  async create(dto: CreateEmployeeDto) {
    const employeeId = dto.employeeId.trim().toUpperCase();

    const email = dto.email.trim().toLowerCase();

    if (Buffer.byteLength(dto.password, 'utf8') > 72) {
      throw new RpcException({
        statusCode: 400,
        message: 'Password exceeds maximum byte length',
      });
    }

    const hashedPassword = await bcrypt.hash(dto.password, 12);

    try {
      return await this.dataSource.transaction(async (manager) => {
        const userRepository = manager.getRepository(UserEntity);

        const employeeRepository = manager.getRepository(EmployeeEntity);

        const existingUser = await userRepository.findOne({
          where: [{ employeeId }, { email }],
        });

        if (existingUser) {
          throw new RpcException({
            statusCode: 409,
            message: 'Employee ID or email already exists',
          });
        }

        const user = userRepository.create({
          employeeId,
          email,
          password: hashedPassword,
          role: UserRole.EMPLOYEE,
          isActive: true,
        });

        const savedUser = await userRepository.save(user);

        const employee = employeeRepository.create({
          userId: savedUser.id,
          fullName: dto.fullName,
          department: dto.department,
          position: dto.position,
          phone: dto.phone ?? null,
        });

        const savedEmployee = await employeeRepository.save(employee);

        return {
          message: 'Employee created successfully',

          data: this.mapEmployee(savedEmployee, savedUser),
        };
      });
    } catch (error) {
      if (error instanceof QueryFailedError) {
        const driverError = error.driverError as {
          code?: string;
        };

        if (driverError.code === 'ER_DUP_ENTRY') {
          throw new RpcException({
            statusCode: 409,
            message: 'Employee ID or email already exists',
          });
        }
      }

      throw error;
    }
  }

  async findAll(query: QueryEmployeeDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const queryBuilder = this.employeeRepository
      .createQueryBuilder('employee')
      .innerJoinAndSelect('employee.user', 'user')
      .where('user.role = :role', {
        role: UserRole.EMPLOYEE,
      });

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

    if (query.department) {
      queryBuilder.andWhere('employee.department = :department', {
        department: query.department,
      });
    }

    if (query.isActive !== undefined) {
      queryBuilder.andWhere('user.isActive = :isActive', {
        isActive: query.isActive,
      });
    }

    const [employees, total] = await queryBuilder
      .orderBy('employee.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return {
      data: employees.map((employee) =>
        this.mapEmployee(employee, employee.user),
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
    const employee = await this.employeeRepository.findOne({
      where: {
        id,
        user: {
          role: UserRole.EMPLOYEE,
        },
      },

      relations: {
        user: true,
      },
    });

    if (!employee) {
      throw new RpcException({
        statusCode: 404,
        message: 'Employee not found',
      });
    }

    return {
      data: this.mapEmployee(employee, employee.user),
    };
  }

  async update(id: number, dto: UpdateEmployeeDto) {
    if (Object.keys(dto).length === 0) {
      throw new RpcException({
        statusCode: 400,
        message: 'No fields provided for update',
      });
    }

    if (
      dto.password !== undefined &&
      Buffer.byteLength(dto.password, 'utf8') > 72
    ) {
      throw new RpcException({
        statusCode: 400,
        message: 'Password exceeds maximum byte length',
      });
    }

    const hashedPassword =
      dto.password !== undefined
        ? await bcrypt.hash(dto.password, 12)
        : undefined;

    try {
      return await this.dataSource.transaction(async (manager) => {
        const userRepository = manager.getRepository(UserEntity);

        const employeeRepository = manager.getRepository(EmployeeEntity);

        const employee = await employeeRepository.findOne({
          where: {
            id,
            user: {
              role: UserRole.EMPLOYEE,
            },
          },
          relations: {
            user: true,
          },
        });

        if (!employee) {
          throw new RpcException({
            statusCode: 404,
            message: 'Employee not found',
          });
        }

        const user = employee.user;

        if (dto.email !== undefined) {
          const email = dto.email.trim().toLowerCase();

          const existingUser = await userRepository.findOne({
            where: { email },
          });

          if (existingUser && existingUser.id !== user.id) {
            throw new RpcException({
              statusCode: 409,
              message: 'Email already exists',
            });
          }

          user.email = email;
        }

        if (hashedPassword !== undefined) {
          user.password = hashedPassword;
        }

        if (dto.isActive !== undefined) {
          user.isActive = dto.isActive;
        }

        if (dto.fullName !== undefined) {
          employee.fullName = dto.fullName;
        }

        if (dto.department !== undefined) {
          employee.department = dto.department;
        }

        if (dto.position !== undefined) {
          employee.position = dto.position;
        }

        if (dto.phone !== undefined) {
          employee.phone = dto.phone;
        }

        const savedUser = await userRepository.save(user);

        const savedEmployee = await employeeRepository.save(employee);

        return {
          message: 'Employee updated successfully',

          data: this.mapEmployee(savedEmployee, savedUser),
        };
      });
    } catch (error) {
      if (error instanceof QueryFailedError) {
        const driverError = error.driverError as {
          code?: string;
        };

        if (driverError.code === 'ER_DUP_ENTRY') {
          throw new RpcException({
            statusCode: 409,
            message: 'Email already exists',
          });
        }
      }

      throw error;
    }
  }

  async deactivate(id: number) {
    await this.update(id, {
      isActive: false,
    });

    return {
      message: 'Employee deactivated successfully',
    };
  }

  private mapEmployee(employee: EmployeeEntity, user: UserEntity) {
    return {
      id: employee.id,
      userId: user.id,
      employeeId: user.employeeId,
      email: user.email,
      fullName: employee.fullName,
      department: employee.department,
      position: employee.position,
      phone: employee.phone,
      role: user.role,
      isActive: user.isActive,
      createdAt: employee.createdAt,
      updatedAt: employee.updatedAt,
    };
  }
}
