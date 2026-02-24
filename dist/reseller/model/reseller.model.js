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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reseller = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const customer_model_1 = require("../../customer/model/customer.model");
const admin_model_1 = require("../../admin/model/admin.model");
let Reseller = class Reseller extends sequelize_typescript_1.Model {
};
exports.Reseller = Reseller;
__decorate([
    sequelize_typescript_1.Index,
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.UUID,
        defaultValue: sequelize_typescript_1.DataType.UUIDV4,
        unique: true,
    }),
    __metadata("design:type", String)
], Reseller.prototype, "uuid", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ allowNull: false }),
    __metadata("design:type", String)
], Reseller.prototype, "name", void 0);
__decorate([
    (0, sequelize_typescript_1.Index)({ name: 'reseller-email-index', unique: true }),
    (0, sequelize_typescript_1.Column)({
        allowNull: false,
        unique: true,
        validate: { isEmail: true },
    }),
    __metadata("design:type", String)
], Reseller.prototype, "email", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ allowNull: false }),
    __metadata("design:type", String)
], Reseller.prototype, "password", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.TEXT,
        allowNull: true,
    }),
    __metadata("design:type", Object)
], Reseller.prototype, "refreshToken", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.STRING,
        allowNull: true,
    }),
    __metadata("design:type", Object)
], Reseller.prototype, "resetToken", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.DATE,
        allowNull: true,
    }),
    __metadata("design:type", Object)
], Reseller.prototype, "resetTokenExpiry", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.FLOAT, defaultValue: 0 }),
    __metadata("design:type", Number)
], Reseller.prototype, "commissionPercentage", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.ENUM('ACTIVE', 'SUSPENDED'),
        defaultValue: 'ACTIVE',
    }),
    __metadata("design:type", String)
], Reseller.prototype, "status", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => admin_model_1.Admin),
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.INTEGER }),
    __metadata("design:type", Number)
], Reseller.prototype, "adminId", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => customer_model_1.Customer),
    __metadata("design:type", Array)
], Reseller.prototype, "customers", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => admin_model_1.Admin),
    __metadata("design:type", admin_model_1.Admin)
], Reseller.prototype, "admin", void 0);
exports.Reseller = Reseller = __decorate([
    (0, sequelize_typescript_1.Table)({ tableName: 'resellers', timestamps: true, paranoid: true })
], Reseller);
//# sourceMappingURL=reseller.model.js.map