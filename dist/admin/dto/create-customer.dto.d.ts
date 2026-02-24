export declare class CreateCustomerDto {
    name: string;
    email: string;
    planType?: 'BASIC' | 'PREMIUM';
    status?: 'ACTIVE' | 'SUSPENDED';
}
