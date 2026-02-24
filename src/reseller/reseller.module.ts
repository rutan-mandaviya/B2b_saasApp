import { forwardRef, Module } from '@nestjs/common';
import { Reseller } from './model/reseller.model';
import { SequelizeModule } from '@nestjs/sequelize';
import { ResellerController } from './reseller.controller';
import { ResellerService } from './reseller.service';
import { Customer } from 'src/customer/model/customer.model';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Reseller, Customer]),
    forwardRef(() => AuthModule),
  ],
  exports: [SequelizeModule, ResellerService],
  controllers: [ResellerController],
  providers: [ResellerService],
})
export class ResellerModule {}
