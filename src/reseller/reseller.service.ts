import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op, WhereOptions } from 'sequelize';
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

@Injectable()
export class ResellerService {
  constructor(
    @InjectModel(Reseller) private resellerModel: typeof Reseller,
    @InjectModel(Customer) private customerModel: typeof Customer,
  ) {}

  // 1. Create
  async createCustomer(dto: Partial<Customer>, resellerId: number) {
    console.log('rid', resellerId);
    return this.customerModel.create({ ...dto, resellerId });
  }

  // 2. List with Pagination, Search, Filter, and Sort
  async listCustomers(resellerId: number, query: ListCustomersQuery) {
    const {
      page = 1,
      limit = 10,
      search,
      status,
      planType,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = query;

    const offset = (page - 1) * limit;
    const where: WhereOptions<Customer> = { resellerId };

    // Search Logic (Name or Email)
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }

    // Filtering Logic
    if (status) where.status = status;
    if (planType) where.planType = planType;

    const { rows, count } = await this.customerModel.findAndCountAll({
      where,
      limit: Number(limit),
      offset: Number(offset),
      order: [[sortBy, sortOrder]],
    });

    return {
      data: rows,
      meta: {
        totalItems: count,
        itemsPerPage: limit,
        currentPage: page,
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  // 3. Get by ID (Ensure ownership)
  async getCustomerById(id: number, resellerId: number) {
    const customer = await this.customerModel.findOne({
      where: { id, resellerId },
    });
    if (!customer) throw new NotFoundException('Customer not found');
    return customer;
  }

  // 4. Update
  async updateCustomer(id: number, resellerId: number, dto: Partial<Customer>) {
    const customer = await this.getCustomerById(id, resellerId);
    return customer.update(dto);
  }

  // 5. Soft Delete (Sequelize paranoid handles this via .destroy)
  async softDeleteCustomer(id: number, resellerId: number) {
    const customer = await this.getCustomerById(id, resellerId);
    await customer.destroy(); // Sets deletedAt timestamp
    return { message: 'Customer soft-deleted successfully' };
  }

  // 6. Bulk Delete
  async bulkDeleteCustomers(ids: number[], resellerId: number) {
    return this.customerModel.destroy({
      where: {
        id: ids,
        resellerId: resellerId, // Security: Only delete own customers
      },
    });
  }

  // Auth-related methods
  async findByEmail(email: string) {
    return this.resellerModel.findOne({ where: { email } });
  }

  async findByResetToken(token: string) {
    return this.resellerModel.findOne({ where: { resetToken: token } });
  }
}
