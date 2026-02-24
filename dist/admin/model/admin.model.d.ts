import { Model } from 'sequelize-typescript';
import { Reseller } from '../../reseller/model/reseller.model';
import { Customer } from '../../customer/model/customer.model';
import { Role } from '../interfaces/role.enum';
export declare class Admin extends Model {
    uuid: string;
    name: string;
    email: string;
    password: string;
    role: Role;
    isActive: boolean;
    refreshToken: string | null;
    resetToken: string | null;
    resetTokenExpiry: Date | null;
    resellers: Reseller[];
    customers: Customer[];
}
