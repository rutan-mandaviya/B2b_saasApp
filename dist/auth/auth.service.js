"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = __importStar(require("bcryptjs"));
const jwt_1 = require("@nestjs/jwt");
const crypto_1 = require("crypto");
const admin_service_1 = require("../admin/admin.service");
const role_enum_1 = require("../admin/interfaces/role.enum");
const reseller_service_1 = require("../reseller/reseller.service");
let AuthService = class AuthService {
    adminService;
    resellerService;
    jwtService;
    constructor(adminService, resellerService, jwtService) {
        this.adminService = adminService;
        this.resellerService = resellerService;
        this.jwtService = jwtService;
    }
    async findAnyUser(email) {
        const adminUser = await this.adminService.findByEmail(email);
        if (adminUser) {
            return { user: adminUser, role: adminUser.role };
        }
        const resellerUser = await this.resellerService.findByEmail(email);
        if (resellerUser) {
            return { user: resellerUser, role: role_enum_1.Role.RESELLER };
        }
        return null;
    }
    async login(dto) {
        const result = await this.findAnyUser(dto.email);
        if (!result)
            throw new common_1.BadRequestException('Invalid credentials');
        const { user, role } = result;
        console.log('userrrrrr', dto);
        const isPasswordValid = await bcrypt.compare(dto.password, user.password);
        if (!isPasswordValid)
            throw new common_1.BadRequestException('Invalid credentials');
        const payload = {
            userId: user.id,
            email: user.email,
            role,
        };
        const accessToken = this.jwtService.sign(payload);
        const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });
        user.refreshToken = await bcrypt.hash(refreshToken, 10);
        await user.save();
        return { accessToken, refreshToken, role };
    }
    async refreshToken(dto) {
        const decoded = this.jwtService.decode(dto.refreshToken);
        if (!decoded || !decoded.email)
            throw new common_1.BadRequestException('Invalid token');
        const result = await this.findAnyUser(decoded.email);
        if (!result || !result.user.refreshToken)
            throw new common_1.BadRequestException('Invalid refresh token');
        const isMatch = await bcrypt.compare(dto.refreshToken, result.user.refreshToken);
        if (!isMatch)
            throw new common_1.BadRequestException('Invalid refresh token');
        const payload = {
            userId: result.user.id,
            email: result.user.email,
            role: result.role,
        };
        return {
            accessToken: this.jwtService.sign(payload),
            refreshToken: dto.refreshToken,
        };
    }
    async forgotPassword(dto) {
        const result = await this.findAnyUser(dto.email);
        if (!result)
            throw new common_1.BadRequestException('User not found');
        const { user } = result;
        const resetToken = (0, crypto_1.randomBytes)(32).toString('hex');
        const expiry = new Date();
        expiry.setMinutes(expiry.getMinutes() + 15);
        user.resetToken = resetToken;
        user.resetTokenExpiry = expiry;
        await user.save();
        return { message: 'Reset token generated', resetToken };
    }
    async resetPassword(dto) {
        let user = await this.adminService.findByResetToken(dto.token);
        if (!user) {
            user = await this.resellerService.findByResetToken(dto.token);
        }
        if (!user || !user.resetTokenExpiry || user.resetTokenExpiry < new Date()) {
            throw new common_1.BadRequestException('Invalid or expired token');
        }
        user.password = await bcrypt.hash(dto.newPassword, 10);
        user.resetToken = null;
        user.resetTokenExpiry = null;
        await user.save();
        return { message: 'Password reset successful' };
    }
    async register(dto) {
        const existing = await this.findAnyUser(dto.email);
        if (existing)
            throw new common_1.BadRequestException('Email already exists');
        const user = await this.adminService.create(dto);
        return {
            message: 'Admin registered successfully',
            user: { id: user.id, email: user.email },
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [admin_service_1.AdminService,
        reseller_service_1.ResellerService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map