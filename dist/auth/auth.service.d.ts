import { JwtService } from '@nestjs/jwt';
import { AdminService } from 'src/admin/admin.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { ResellerService } from 'src/reseller/reseller.service';
export declare class AuthService {
    private adminService;
    private resellerService;
    private jwtService;
    constructor(adminService: AdminService, resellerService: ResellerService, jwtService: JwtService);
    private findAnyUser;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        role: string;
    }>;
    refreshToken(dto: RefreshTokenDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    forgotPassword(dto: ForgotPasswordDto): Promise<{
        message: string;
        resetToken: string;
    }>;
    resetPassword(dto: ResetPasswordDto): Promise<{
        message: string;
    }>;
    register(dto: RegisterDto): Promise<{
        message: string;
        user: {
            id: number;
            email: string;
        };
    }>;
}
