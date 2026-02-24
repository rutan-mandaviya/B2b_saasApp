import { AdminService } from './admin.service';
import { CreateResellerDto } from './dto/create-reseller.dto';
import { CreateCustomerDto } from './dto/create-customer.dto';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    createReseller(dto: CreateResellerDto, adminId: number): Promise<{
        message: string;
        reseller: import("../reseller/model/reseller.model").Reseller;
    }>;
    getAllResellers(query: any): Promise<{
        message: string;
        data: import("../reseller/model/reseller.model").Reseller[];
        meta: {
            totalItems: number;
            currentPage: number;
            totalPages: number;
        };
    }>;
    updateReseller(id: number, dto: any): Promise<import("../reseller/model/reseller.model").Reseller>;
    bulkDeleteResellers(ids: number[]): Promise<{
        message: string;
    }>;
    createCustomer(dto: CreateCustomerDto, adminId: number): Promise<{
        message: string;
        customer: import("../customer/model/customer.model").Customer;
    }>;
    getAllCustomers(query: any): Promise<{
        message: string;
        data: import("../customer/model/customer.model").Customer[];
        meta: {
            totalItems: number;
            currentPage: number;
            totalPages: number;
        };
    }>;
    getProfile(adminId: number): Promise<{
        message: string;
        admin: import("./model/admin.model").Admin;
    }>;
}
