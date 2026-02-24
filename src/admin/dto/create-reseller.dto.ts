import { IsEmail, IsNotEmpty, IsNumber, MinLength } from 'class-validator';

export class CreateResellerDto {
  @IsEmail()
  email: string;
  @IsNotEmpty()
  name: string;

  @IsNumber()
  commissionPercentage: number;

  @MinLength(6)
  password?: string;
}
