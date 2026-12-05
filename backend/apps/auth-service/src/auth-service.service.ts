import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { RpcException } from '@nestjs/microservices';
import { Repository } from 'typeorm';
import bcrypt from 'bcrypt';

import { UserEntity } from '@app/database';
import { LoginDto } from '@app/common';
import type { JwtPayload } from '@app/common';

@Injectable()
export class AuthServiceService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,

    private readonly jwtService: JwtService,
  ) {}

  getHealth() {
    return {
      service: 'auth-service',
      status: 'running',
      message: 'Auth Service is healthy',
    };
  }

  async login(loginDto: LoginDto) {
    const identifier = loginDto.username.trim();
    const { password } = loginDto;

    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .leftJoinAndSelect('user.employee', 'employee')
      .where('(user.email = :identifier OR user.employeeId = :identifier)', {
        identifier,
      })
      .getOne();

    if (!user || !user.isActive) {
      throw new RpcException({
        statusCode: 401,
        message: 'Invalid credentials',
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new RpcException({
        statusCode: 401,
        message: 'Invalid credentials',
      });
    }

    const payload: JwtPayload = {
      sub: user.id,
      employeeId: user.employeeId,
      role: user.role,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      message: 'Login successful',
      accessToken,
      tokenType: 'Bearer',

      user: {
        id: user.id,
        employeeId: user.employeeId,
        email: user.email,
        role: user.role,
        fullName: user.employee?.fullName ?? null,
      },
    };
  }

  async getProfile(userId: number) {
    const user = await this.userRepository.findOne({
      where: {
        id: userId,
        isActive: true,
      },

      relations: {
        employee: true,
      },
    });

    if (!user) {
      throw new RpcException({
        statusCode: 401,
        message: 'User not found or inactive',
      });
    }

    return {
      id: user.id,
      employeeId: user.employeeId,
      email: user.email,
      role: user.role,
      isActive: user.isActive,

      employee: user.employee
        ? {
            id: user.employee.id,
            fullName: user.employee.fullName,
            department: user.employee.department,
            position: user.employee.position,
            phone: user.employee.phone,
          }
        : null,

      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
