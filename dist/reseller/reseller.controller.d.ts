import { ResellerService } from './reseller.service';
export declare class ResellerController {
    private readonly resellerService;
    constructor(resellerService: ResellerService);
    create(dto: any, rid: number): Promise<import("../customer/model/customer.model").Customer>;
    findAll(query: any, rid: number): Promise<{
        data: import("../customer/model/customer.model").Customer[];
        meta: {
            totalItems: number;
            itemsPerPage: number;
            currentPage: number;
            totalPages: number;
        };
    }>;
    findOne(id: number, rid: number): Promise<import("../customer/model/customer.model").Customer>;
    update(id: number, dto: any, rid: number): Promise<import("../customer/model/customer.model").Customer>;
    bulkDelete(ids: number[], rid: number): Promise<number>;
    remove(id: number, rid: number): Promise<{
        message: string;
    }>;
}
