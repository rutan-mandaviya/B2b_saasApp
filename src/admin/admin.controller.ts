import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Query,
  Put,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateResellerDto } from './dto/create-reseller.dto';
import { Role } from './interfaces/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { GetUser } from '../common/decorators/get-user.decorator';
import { CreateCustomerDto } from './dto/create-customer.dto';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // --- RESELLER MANAGEMENT (By Super Admin) ---

  @Post('resellers')
  @Roles(Role.SUPER_ADMIN)
  async createReseller(
    @Body() dto: CreateResellerDto,
    @GetUser('userId') adminId: number,
  ) {
    return this.adminService.createReseller(dto, adminId);
  }

  @Get('resellers')
  @Roles(Role.SUPER_ADMIN)
  async getAllResellers(@Query() query: any) {
    // Pass query for pagination, search, and filter
    return this.adminService.getAllResellers(query);
  }

  // @Get('resellers/:id')
  // @Roles(Role.SUPER_ADMIN)
  // async getResellerById(@Param('id') id: number) {
  //   return this.adminService.getResellerById(id);
  // }

  @Put('resellers/:id')
  @Roles(Role.SUPER_ADMIN)
  async updateReseller(@Param('id') id: number, @Body() dto: any) {
    return this.adminService.updateReseller(id, dto);
  }

  @Delete('resellers/bulk')
  @Roles(Role.SUPER_ADMIN)
  async bulkDeleteResellers(@Body('ids') ids: number[]) {
    return this.adminService.bulkDeleteResellers(ids);
  }

  // --- CUSTOMER MANAGEMENT (Directly by Admin) ---

  @Post('customers')
  @Roles(Role.SUPER_ADMIN)
  async createCustomer(
    @Body() dto: CreateCustomerDto,
    @GetUser('userId') adminId: number,
  ) {
    return this.adminService.createCustomer(dto, adminId);
  }

  @Get('customers')
  @Roles(Role.SUPER_ADMIN)
  async getAllCustomers(@Query() query: any) {
    return this.adminService.getAllCustomers(query);
  }

  // --- ADMIN PROFILE ---

  @Get('profile')
  @Roles(Role.SUPER_ADMIN)
  async getProfile(@GetUser('userId') adminId: number) {
    return this.adminService.getProfile(adminId);
  }
}
