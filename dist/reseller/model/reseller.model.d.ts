import { Model } from 'sequelize-typescript';
import { Customer } from '../../customer/model/customer.model';
import { Admin } from '../../admin/model/admin.model';
export declare class Reseller extends Model {
    uuid: string;
    name: string;
    email: string;
    password: string;
    refreshToken: string | null;
    resetToken: string | null;
    resetTokenExpiry: Date | null;
    commissionPercentage: number;
    status: string;
    adminId: number;
    customers: Customer[];
    admin: Admin;
}
