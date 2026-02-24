import { IsNotEmpty, IsEmail, IsOptional } from 'class-validator';

export class CreateCustomerDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  planType?: 'BASIC' | 'PREMIUM';

  @IsOptional()
  status?: 'ACTIVE' | 'SUSPENDED';
}
