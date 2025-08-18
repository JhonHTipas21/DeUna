import { IsNotEmpty, IsString } from 'class-validator';
export class CreateRequestDto {
  @IsString() @IsNotEmpty() serviceId: string;
  @IsString() @IsNotEmpty() providerId: string;
}
