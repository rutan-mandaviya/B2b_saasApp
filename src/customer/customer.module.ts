import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Customer } from './model/customer.model';

@Module({
  imports: [SequelizeModule.forFeature([Customer])],
  exports: [SequelizeModule],
})
export class CustomerModule {}
