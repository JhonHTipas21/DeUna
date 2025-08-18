import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
export class CreateServiceDto {
  @IsString() @IsNotEmpty() title: string;
  @IsString() @IsNotEmpty() description: string;
  @IsString() @IsNotEmpty() category: string;
  @IsNumber() price: number;
  @IsOptional() @IsString() location?: string;
}
