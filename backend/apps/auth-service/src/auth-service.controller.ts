import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { LoginDto } from '@app/common';
import { AuthServiceService } from './auth-service.service.js';

@Controller()
export class AuthServiceController {
  constructor(private readonly authService: AuthServiceService) {}

  @MessagePattern({ cmd: 'auth_health' })
  getHealth() {
    return this.authService.getHealth();
  }

  @MessagePattern({ cmd: 'auth_login' })
  async login(@Payload() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @MessagePattern({ cmd: 'auth_profile' })
  async getProfile(@Payload() data: { userId: number }) {
    return this.authService.getProfile(data.userId);
  }
}
