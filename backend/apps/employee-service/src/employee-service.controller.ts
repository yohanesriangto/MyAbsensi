import { Controller } from '@nestjs/common';

import { MessagePattern, Payload } from '@nestjs/microservices';

import {
  CreateEmployeeDto,
  UpdateEmployeeDto,
  QueryEmployeeDto,
} from '@app/common';

import { EmployeeServiceService } from './employee-service.service.js';

@Controller()
export class EmployeeServiceController {
  constructor(private readonly employeeService: EmployeeServiceService) {}

  @MessagePattern({ cmd: 'employee_health' })
  getHealth() {
    return this.employeeService.getHealth();
  }

  @MessagePattern({ cmd: 'employee_create' })
  create(@Payload() dto: CreateEmployeeDto) {
    return this.employeeService.create(dto);
  }

  @MessagePattern({ cmd: 'employee_find_all' })
  findAll(@Payload() query: QueryEmployeeDto) {
    return this.employeeService.findAll(query);
  }

  @MessagePattern({ cmd: 'employee_find_one' })
  findOne(@Payload() data: { id: number }) {
    return this.employeeService.findOne(data.id);
  }

  @MessagePattern({ cmd: 'employee_update' })
  update(
    @Payload()
    data: {
      id: number;
      dto: UpdateEmployeeDto;
    },
  ) {
    return this.employeeService.update(data.id, data.dto);
  }

  @MessagePattern({ cmd: 'employee_deactivate' })
  deactivate(@Payload() data: { id: number }) {
    return this.employeeService.deactivate(data.id);
  }
}
