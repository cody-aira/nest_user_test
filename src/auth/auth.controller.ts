import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginRequest } from './dtos/login.request';
import { LoginResponse } from './dtos/login.response';
import { getRawAsset } from 'node:sea';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("/login")
  public async login(@Body() loginRequest: LoginRequest): Promise<LoginResponse> {
    const ret: LoginResponse = {
      result: false,
      token: '',
    };

    const check_ret: boolean = await this.authService.checkUser(loginRequest.username, loginRequest.password);
    if (check_ret === true) {
      ret.result = true;
      ret.token = '12345';
    }

    return ret;
  }
}
