"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResellerModule = void 0;
const common_1 = require("@nestjs/common");
const reseller_model_1 = require("./model/reseller.model");
const sequelize_1 = require("@nestjs/sequelize");
const reseller_controller_1 = require("./reseller.controller");
const reseller_service_1 = require("./reseller.service");
const customer_model_1 = require("../customer/model/customer.model");
const auth_module_1 = require("../auth/auth.module");
let ResellerModule = class ResellerModule {
};
exports.ResellerModule = ResellerModule;
exports.ResellerModule = ResellerModule = __decorate([
    (0, common_1.Module)({
        imports: [
            sequelize_1.SequelizeModule.forFeature([reseller_model_1.Reseller, customer_model_1.Customer]),
            (0, common_1.forwardRef)(() => auth_module_1.AuthModule),
        ],
        exports: [sequelize_1.SequelizeModule, reseller_service_1.ResellerService],
        controllers: [reseller_controller_1.ResellerController],
        providers: [reseller_service_1.ResellerService],
    })
], ResellerModule);
//# sourceMappingURL=reseller.module.js.map