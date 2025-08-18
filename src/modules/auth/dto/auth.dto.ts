import { IsEmail, IsIn, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty() name: string;
  @IsEmail() email: string;
  @MinLength(6) password: string;
  @IsIn(['CLIENT', 'PROVIDER']) role: 'CLIENT' | 'PROVIDER';
}

export class LoginDto {
  @IsEmail() email: string;
  @MinLength(6) password: string;
}
