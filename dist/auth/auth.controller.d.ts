import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import type { IjwtRequest } from './interface/userpayload.interface';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        message: string;
        user: {
            id: number;
            email: string;
        };
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        role: string;
    }>;
    getProfile(req: IjwtRequest): {
        message: string;
        user: IjwtRequest['user'];
    };
    refresh(dto: RefreshTokenDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    getAdminData(): {
        secret: string;
    };
    forgot(dto: ForgotPasswordDto): Promise<{
        message: string;
        resetToken: string;
    }>;
    reset(dto: ResetPasswordDto): Promise<{
        message: string;
    }>;
}
