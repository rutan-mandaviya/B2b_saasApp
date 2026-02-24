import { Admin } from './model/admin.model';
import { Reseller } from 'src/reseller/model/reseller.model';
import { Customer } from 'src/customer/model/customer.model';
import { CreateResellerDto } from './dto/create-reseller.dto';
interface PaginationQuery {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}
interface CustomerQuery extends PaginationQuery {
    planType?: string;
}
export declare class AdminService {
    private adminModel;
    private readonly resellerModel;
    private readonly customerModel;
    constructor(adminModel: typeof Admin, resellerModel: typeof Reseller, customerModel: typeof Customer);
    create(data: Partial<Admin>): Promise<Admin>;
    findByEmail(email: string): Promise<Admin | null>;
    findByResetToken(token: string): Promise<Admin | null>;
    createReseller(dto: CreateResellerDto, adminId: number): Promise<{
        message: string;
        reseller: Reseller;
    }>;
    getAllResellers(query: PaginationQuery): Promise<{
        message: string;
        data: Reseller[];
        meta: {
            totalItems: number;
            currentPage: number;
            totalPages: number;
        };
    }>;
    updateReseller(id: number, dto: Partial<Reseller>): Promise<Reseller>;
    bulkDeleteResellers(ids: number[]): Promise<{
        message: string;
    }>;
    getAllCustomers(query: CustomerQuery): Promise<{
        message: string;
        data: Customer[];
        meta: {
            totalItems: number;
            currentPage: number;
            totalPages: number;
        };
    }>;
    createCustomer(dto: Partial<Customer>, adminId: number): Promise<{
        message: string;
        customer: Customer;
    }>;
    getProfile(adminId: number): Promise<{
        message: string;
        admin: Admin;
    }>;
}
export {};
