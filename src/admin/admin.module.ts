import { forwardRef, Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Admin } from './model/admin.model';
import { AuthModule } from '../auth/auth.module';
import { AdminService } from './admin.service';
import { Reseller } from 'src/reseller/model/reseller.model';
import { Customer } from 'src/customer/model/customer.model';

@Module({
  imports: [
    SequelizeModule.forFeature([Admin, Reseller, Customer]),
    forwardRef(() => AuthModule),
  ],
  controllers: [AdminController],
  providers: [AdminService],
  exports: [AdminService, SequelizeModule],
})
export class AdminModule {}
