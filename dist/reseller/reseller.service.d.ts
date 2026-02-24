import { Customer } from '../customer/model/customer.model';
import { Reseller } from './model/reseller.model';
interface ListCustomersQuery {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    planType?: string;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}
export declare class ResellerService {
    private resellerModel;
    private customerModel;
    constructor(resellerModel: typeof Reseller, customerModel: typeof Customer);
    createCustomer(dto: Partial<Customer>, resellerId: number): Promise<Customer>;
    listCustomers(resellerId: number, query: ListCustomersQuery): Promise<{
        data: Customer[];
        meta: {
            totalItems: number;
            itemsPerPage: number;
            currentPage: number;
            totalPages: number;
        };
    }>;
    getCustomerById(id: number, resellerId: number): Promise<Customer>;
    updateCustomer(id: number, resellerId: number, dto: Partial<Customer>): Promise<Customer>;
    softDeleteCustomer(id: number, resellerId: number): Promise<{
        message: string;
    }>;
    bulkDeleteCustomers(ids: number[], resellerId: number): Promise<number>;
    findByEmail(email: string): Promise<Reseller | null>;
    findByResetToken(token: string): Promise<Reseller | null>;
}
export {};
