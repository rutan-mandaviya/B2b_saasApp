import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Admin } from './model/admin.model';
import { hash } from 'bcryptjs';
import { Reseller } from 'src/reseller/model/reseller.model';
import { Customer } from 'src/customer/model/customer.model';
import { CreateResellerDto } from './dto/create-reseller.dto';
import { Op, WhereOptions } from 'sequelize';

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

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(Admin) private adminModel: typeof Admin,
    @InjectModel(Reseller) private readonly resellerModel: typeof Reseller,
    @InjectModel(Customer) private readonly customerModel: typeof Customer,
  ) {}

  async create(data: Partial<Admin>) {
    if (!data.password) {
      throw new Error('Password is required');
    }
    const hashedPassword = await hash(data.password, 10);
    return this.adminModel.create({ ...data, password: hashedPassword });
  }

  async findByEmail(email: string) {
    return this.adminModel.findOne({ where: { email } });
  }

  async findByResetToken(token: string) {
    return this.adminModel.findOne({ where: { resetToken: token } });
  }

  async createReseller(dto: CreateResellerDto, adminId: number) {
    // Note: Ensure your Reseller model has email/password fields for login
    const hashedPassword = await hash(dto.password || '123456', 10);
    const reseller = await this.resellerModel.create({
      ...dto,
      password: hashedPassword,
      adminId,
    });
    return { message: 'Reseller created successfully', reseller };
  }

  async getAllResellers(query: PaginationQuery) {
    const {
      page = 1,
      limit = 10,
      search,
      status,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = query;
    const offset = (page - 1) * limit;

    const where: WhereOptions<Reseller> = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;

    const { rows, count } = await this.resellerModel.findAndCountAll({
      where,
      limit: Number(limit),
      offset: Number(offset),
      order: [[sortBy, sortOrder]],
      include: [{ model: Customer, attributes: ['id'] }], // To count customers
    });

    return {
      message: 'Resellers retrieved successfully',
      data: rows,
      meta: {
        totalItems: count,
        currentPage: page,
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async updateReseller(id: number, dto: Partial<Reseller>) {
    const reseller = await this.resellerModel.findByPk(id);
    if (!reseller) throw new NotFoundException('Reseller not found');
    return reseller.update(dto);
  }

  async bulkDeleteResellers(ids: number[]) {
    if (!ids || ids.length === 0)
      throw new BadRequestException('No IDs provided');
    await this.resellerModel.destroy({ where: { id: ids } });
    return { message: 'Resellers deleted successfully' };
  }

  // --- CUSTOMER MANAGEMENT ---

  async getAllCustomers(query: CustomerQuery) {
    const { page = 1, limit = 10, search, status, planType } = query;
    const offset = (page - 1) * limit;

    const where: WhereOptions<Customer> = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;
    if (planType) where.planType = planType;

    const { rows, count } = await this.customerModel.findAndCountAll({
      where,
      limit: Number(limit),
      offset: Number(offset),
      include: [{ model: Reseller, attributes: ['name'] }],
    });

    return {
      message: 'Customers retrieved successfully',
      data: rows,
      meta: {
        totalItems: count,
        currentPage: page,
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async createCustomer(dto: Partial<Customer>, adminId: number) {
    const customer = await this.customerModel.create({
      ...dto,
      adminId: adminId,
    });
    return { message: 'Customer created successfully', customer };
  }

  // --- PROFILE ---

  async getProfile(adminId: number) {
    const admin = await this.adminModel.findByPk(adminId, {
      attributes: ['id', 'name', 'email', 'role'],
    });
    if (!admin) throw new NotFoundException('Admin not found');
    return { message: 'Admin profile retrieved successfully', admin };
  }
}
