import { Injectable, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { randomBytes } from 'crypto';
import { AdminService } from 'src/admin/admin.service';

import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { IJwtPayload } from './interface/userpayload.interface';
import { Admin } from 'src/admin/model/admin.model';
import { Reseller } from 'src/reseller/model/reseller.model';
import { Role } from 'src/admin/interfaces/role.enum';
import { ResellerService } from 'src/reseller/reseller.service';

type UserType = Admin | Reseller;

@Injectable()
export class AuthService {
  constructor(
    private adminService: AdminService,
    private resellerService: ResellerService, // Injected Reseller Service
    private jwtService: JwtService,
  ) {}

  // --- HELPER: Find User in Multiple Tables ---
  private async findAnyUser(
    email: string,
  ): Promise<{ user: UserType; role: Role | string } | null> {
    // 1. Check Admin
    const adminUser = await this.adminService.findByEmail(email);
    if (adminUser) {
      return { user: adminUser, role: adminUser.role };
    }

    // 2. Check Reseller if not found in Admin
    const resellerUser = await this.resellerService.findByEmail(email);
    if (resellerUser) {
      return { user: resellerUser, role: Role.RESELLER };
    }

    return null;
  }

  // --- LOGIN: Works for both Admin & Reseller ---
  async login(dto: LoginDto) {
    const result = await this.findAnyUser(dto.email);
    if (!result) throw new BadRequestException('Invalid credentials');

    const { user, role } = result;
    console.log('userrrrrr', dto);

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) throw new BadRequestException('Invalid credentials');

    const payload: IJwtPayload = {
      userId: user.id as number,
      email: user.email,
      role,
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

    // Hash and Save Refresh Token
    user.refreshToken = await bcrypt.hash(refreshToken, 10);
    await user.save();

    return { accessToken, refreshToken, role };
  }

  // --- REFRESH TOKEN: Reusable Logic ---
  async refreshToken(dto: RefreshTokenDto) {
    const decoded = this.jwtService.decode<IJwtPayload>(dto.refreshToken);
    if (!decoded || !decoded.email)
      throw new BadRequestException('Invalid token');

    const result = await this.findAnyUser(decoded.email);
    if (!result || !result.user.refreshToken)
      throw new BadRequestException('Invalid refresh token');

    const isMatch = await bcrypt.compare(
      dto.refreshToken,
      result.user.refreshToken,
    );
    if (!isMatch) throw new BadRequestException('Invalid refresh token');

    const payload: IJwtPayload = {
      userId: result.user.id as number,
      email: result.user.email,
      role: result.role,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      refreshToken: dto.refreshToken, // Optionally rotate this too
    };
  }

  // --- FORGOT PASSWORD: Multi-Table Support ---
  async forgotPassword(dto: ForgotPasswordDto) {
    const result = await this.findAnyUser(dto.email);
    if (!result) throw new BadRequestException('User not found');

    const { user } = result;
    const resetToken = randomBytes(32).toString('hex');
    const expiry = new Date();
    expiry.setMinutes(expiry.getMinutes() + 15);

    user.resetToken = resetToken;
    user.resetTokenExpiry = expiry;
    await user.save();

    return { message: 'Reset token generated', resetToken };
  }

  // --- RESET PASSWORD ---
  async resetPassword(dto: ResetPasswordDto) {
    // Note: You might need a more complex findByResetToken that checks both tables
    // For now, checking Admin; you can extend your findAnyUser to search by resetToken too
    let user: UserType | null = await this.adminService.findByResetToken(
      dto.token,
    );
    if (!user) {
      user = await this.resellerService.findByResetToken(dto.token);
    }

    if (!user || !user.resetTokenExpiry || user.resetTokenExpiry < new Date()) {
      throw new BadRequestException('Invalid or expired token');
    }

    user.password = await bcrypt.hash(dto.newPassword, 10);
    user.resetToken = null;
    user.resetTokenExpiry = null;
    await user.save();

    return { message: 'Password reset successful' };
  }

  // --- REGISTER (Usually Admin Only) ---
  async register(dto: RegisterDto) {
    const existing = await this.findAnyUser(dto.email);
    if (existing) throw new BadRequestException('Email already exists');

    const user = await this.adminService.create(dto);
    return {
      message: 'Admin registered successfully',
      user: { id: user.id as number, email: user.email },
    };
  }
}
