import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const user = await this.userService.getUserByPhone(loginDto.phoneNumber);
    const isPassCorrect: boolean = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!isPassCorrect) {
      throw new BadRequestException('The password is not correct!');
    }

    const payload: any = { uid: user.uid, phoneNumber: user.phoneNumber };

    const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '30d' });

    return {
      user_info: user,
      access_token: accessToken,
      refresh_token: refreshToken,
    };
  }
}
