import { Controller, Get, Post, UseGuards, Body } from '@nestjs/common'
import { AuthService } from '@/modules/auth/services/auth.service'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'
import { JwtAuthGuard } from '@/shared/guards/jwt-auth.guard'
import { RegisterDto } from '@/modules/auth/dto/register.dto'
import { LoginDto } from '@/modules/auth/dto/login.dto'

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() body: RegisterDto) {
    return this.authService.register(body.email, body.password, body.countryCode);
  }

  @Post('login')
  async login(@Body() body: LoginDto) {
    return this.authService.login(body.email, body.password);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get('users')
  async getAllUsers() {
    return this.authService.fetchAllUsers();
  }
}
