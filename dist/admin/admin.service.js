"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const admin_model_1 = require("./model/admin.model");
const bcryptjs_1 = require("bcryptjs");
const reseller_model_1 = require("../reseller/model/reseller.model");
const customer_model_1 = require("../customer/model/customer.model");
const sequelize_2 = require("sequelize");
let AdminService = class AdminService {
    adminModel;
    resellerModel;
    customerModel;
    constructor(adminModel, resellerModel, customerModel) {
        this.adminModel = adminModel;
        this.resellerModel = resellerModel;
        this.customerModel = customerModel;
    }
    async create(data) {
        if (!data.password) {
            throw new Error('Password is required');
        }
        const hashedPassword = await (0, bcryptjs_1.hash)(data.password, 10);
        return this.adminModel.create({ ...data, password: hashedPassword });
    }
    async findByEmail(email) {
        return this.adminModel.findOne({ where: { email } });
    }
    async findByResetToken(token) {
        return this.adminModel.findOne({ where: { resetToken: token } });
    }
    async createReseller(dto, adminId) {
        const hashedPassword = await (0, bcryptjs_1.hash)(dto.password || '123456', 10);
        const reseller = await this.resellerModel.create({
            ...dto,
            password: hashedPassword,
            adminId,
        });
        return { message: 'Reseller created successfully', reseller };
    }
    async getAllResellers(query) {
        const { page = 1, limit = 10, search, status, sortBy = 'createdAt', sortOrder = 'DESC', } = query;
        const offset = (page - 1) * limit;
        const where = {};
        if (search) {
            where[sequelize_2.Op.or] = [
                { name: { [sequelize_2.Op.like]: `%${search}%` } },
                { email: { [sequelize_2.Op.like]: `%${search}%` } },
            ];
        }
        if (status)
            where.status = status;
        const { rows, count } = await this.resellerModel.findAndCountAll({
            where,
            limit: Number(limit),
            offset: Number(offset),
            order: [[sortBy, sortOrder]],
            include: [{ model: customer_model_1.Customer, attributes: ['id'] }],
        });
        return {
            message: 'Resellers retrieved successfully',
            data: rows,
            meta: {
                totalItems: count,
                currentPage: page,
                totalPages: Math.ceil(count / limit),
            },
        };
    }
    async updateReseller(id, dto) {
        const reseller = await this.resellerModel.findByPk(id);
        if (!reseller)
            throw new common_1.NotFoundException('Reseller not found');
        return reseller.update(dto);
    }
    async bulkDeleteResellers(ids) {
        if (!ids || ids.length === 0)
            throw new common_1.BadRequestException('No IDs provided');
        await this.resellerModel.destroy({ where: { id: ids } });
        return { message: 'Resellers deleted successfully' };
    }
    async getAllCustomers(query) {
        const { page = 1, limit = 10, search, status, planType } = query;
        const offset = (page - 1) * limit;
        const where = {};
        if (search) {
            where[sequelize_2.Op.or] = [
                { name: { [sequelize_2.Op.like]: `%${search}%` } },
                { email: { [sequelize_2.Op.like]: `%${search}%` } },
            ];
        }
        if (status)
            where.status = status;
        if (planType)
            where.planType = planType;
        const { rows, count } = await this.customerModel.findAndCountAll({
            where,
            limit: Number(limit),
            offset: Number(offset),
            include: [{ model: reseller_model_1.Reseller, attributes: ['name'] }],
        });
        return {
            message: 'Customers retrieved successfully',
            data: rows,
            meta: {
                totalItems: count,
                currentPage: page,
                totalPages: Math.ceil(count / limit),
            },
        };
    }
    async createCustomer(dto, adminId) {
        const customer = await this.customerModel.create({
            ...dto,
            adminId: adminId,
        });
        return { message: 'Customer created successfully', customer };
    }
    async getProfile(adminId) {
        const admin = await this.adminModel.findByPk(adminId, {
            attributes: ['id', 'name', 'email', 'role'],
        });
        if (!admin)
            throw new common_1.NotFoundException('Admin not found');
        return { message: 'Admin profile retrieved successfully', admin };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(admin_model_1.Admin)),
    __param(1, (0, sequelize_1.InjectModel)(reseller_model_1.Reseller)),
    __param(2, (0, sequelize_1.InjectModel)(customer_model_1.Customer)),
    __metadata("design:paramtypes", [Object, Object, Object])
], AdminService);
//# sourceMappingURL=admin.service.js.map