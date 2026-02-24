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
import { ResellerService } from './reseller.service';
import { Roles } from '../common/decorators/roles.decorator';
import { GetUser } from '../common/decorators/get-user.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { JwtAuthGuard } from 'src/common/guards/jwt.guard';

@Controller('reseller')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ResellerController {
  constructor(private readonly resellerService: ResellerService) {}

  @Post('customers')
  @Roles('RESELLER')
  create(@Body() dto: any, @GetUser('userId') rid: number) {
    console.log('userid', rid);
    return this.resellerService.createCustomer(dto, rid);
  }

  @Get('customers')
  @Roles('RESELLER')
  findAll(@Query() query: any, @GetUser('userId') rid: number) {
    return this.resellerService.listCustomers(rid, query);
  }

  @Get('customers/:id')
  @Roles('RESELLER')
  findOne(@Param('id') id: number, @GetUser('userId') rid: number) {
    return this.resellerService.getCustomerById(id, rid);
  }

  @Put('customers/:id')
  @Roles('RESELLER')
  update(
    @Param('id') id: number,
    @Body() dto: any,
    @GetUser('userId') rid: number,
  ) {
    return this.resellerService.updateCustomer(id, rid, dto);
  }

  @Delete('customers/bulk')
  @Roles('RESELLER')
  bulkDelete(@Body('ids') ids: number[], @GetUser('userId') rid: number) {
    return this.resellerService.bulkDeleteCustomers(ids, rid);
  }

  @Delete('customers/:id')
  @Roles('RESELLER')
  remove(@Param('id') id: number, @GetUser('userId') rid: number) {
    return this.resellerService.softDeleteCustomer(id, rid);
  }
}
