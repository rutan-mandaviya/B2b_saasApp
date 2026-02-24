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
exports.ResellerService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const sequelize_2 = require("sequelize");
const customer_model_1 = require("../customer/model/customer.model");
const reseller_model_1 = require("./model/reseller.model");
let ResellerService = class ResellerService {
    resellerModel;
    customerModel;
    constructor(resellerModel, customerModel) {
        this.resellerModel = resellerModel;
        this.customerModel = customerModel;
    }
    async createCustomer(dto, resellerId) {
        console.log('rid', resellerId);
        return this.customerModel.create({ ...dto, resellerId });
    }
    async listCustomers(resellerId, query) {
        const { page = 1, limit = 10, search, status, planType, sortBy = 'createdAt', sortOrder = 'DESC', } = query;
        const offset = (page - 1) * limit;
        const where = { resellerId };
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
            order: [[sortBy, sortOrder]],
        });
        return {
            data: rows,
            meta: {
                totalItems: count,
                itemsPerPage: limit,
                currentPage: page,
                totalPages: Math.ceil(count / limit),
            },
        };
    }
    async getCustomerById(id, resellerId) {
        const customer = await this.customerModel.findOne({
            where: { id, resellerId },
        });
        if (!customer)
            throw new common_1.NotFoundException('Customer not found');
        return customer;
    }
    async updateCustomer(id, resellerId, dto) {
        const customer = await this.getCustomerById(id, resellerId);
        return customer.update(dto);
    }
    async softDeleteCustomer(id, resellerId) {
        const customer = await this.getCustomerById(id, resellerId);
        await customer.destroy();
        return { message: 'Customer soft-deleted successfully' };
    }
    async bulkDeleteCustomers(ids, resellerId) {
        return this.customerModel.destroy({
            where: {
                id: ids,
                resellerId: resellerId,
            },
        });
    }
    async findByEmail(email) {
        return this.resellerModel.findOne({ where: { email } });
    }
    async findByResetToken(token) {
        return this.resellerModel.findOne({ where: { resetToken: token } });
    }
};
exports.ResellerService = ResellerService;
exports.ResellerService = ResellerService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(reseller_model_1.Reseller)),
    __param(1, (0, sequelize_1.InjectModel)(customer_model_1.Customer)),
    __metadata("design:paramtypes", [Object, Object])
], ResellerService);
//# sourceMappingURL=reseller.service.js.map