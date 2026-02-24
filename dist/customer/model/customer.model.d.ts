import { Model } from 'sequelize-typescript';
import { Reseller } from '../../reseller/model/reseller.model';
import { Admin } from '../../admin/model/admin.model';
export declare class Customer extends Model {
    uuid: string;
    name: string;
    email: string;
    planType: string;
    status: string;
    resellerId: number;
    adminId: number;
    reseller: Reseller;
    admin: Admin;
}
