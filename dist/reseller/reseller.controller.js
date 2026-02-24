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
exports.ResellerController = void 0;
const common_1 = require("@nestjs/common");
const reseller_service_1 = require("./reseller.service");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const get_user_decorator_1 = require("../common/decorators/get-user.decorator");
const roles_guard_1 = require("../common/guards/roles.guard");
const jwt_guard_1 = require("../common/guards/jwt.guard");
let ResellerController = class ResellerController {
    resellerService;
    constructor(resellerService) {
        this.resellerService = resellerService;
    }
    create(dto, rid) {
        console.log('userid', rid);
        return this.resellerService.createCustomer(dto, rid);
    }
    findAll(query, rid) {
        return this.resellerService.listCustomers(rid, query);
    }
    findOne(id, rid) {
        return this.resellerService.getCustomerById(id, rid);
    }
    update(id, dto, rid) {
        return this.resellerService.updateCustomer(id, rid, dto);
    }
    bulkDelete(ids, rid) {
        return this.resellerService.bulkDeleteCustomers(ids, rid);
    }
    remove(id, rid) {
        return this.resellerService.softDeleteCustomer(id, rid);
    }
};
exports.ResellerController = ResellerController;
__decorate([
    (0, common_1.Post)('customers'),
    (0, roles_decorator_1.Roles)('RESELLER'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], ResellerController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('customers'),
    (0, roles_decorator_1.Roles)('RESELLER'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", void 0)
], ResellerController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('customers/:id'),
    (0, roles_decorator_1.Roles)('RESELLER'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], ResellerController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)('customers/:id'),
    (0, roles_decorator_1.Roles)('RESELLER'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, Number]),
    __metadata("design:returntype", void 0)
], ResellerController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('customers/bulk'),
    (0, roles_decorator_1.Roles)('RESELLER'),
    __param(0, (0, common_1.Body)('ids')),
    __param(1, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Number]),
    __metadata("design:returntype", void 0)
], ResellerController.prototype, "bulkDelete", null);
__decorate([
    (0, common_1.Delete)('customers/:id'),
    (0, roles_decorator_1.Roles)('RESELLER'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], ResellerController.prototype, "remove", null);
exports.ResellerController = ResellerController = __decorate([
    (0, common_1.Controller)('reseller'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [reseller_service_1.ResellerService])
], ResellerController);
//# sourceMappingURL=reseller.controller.js.map