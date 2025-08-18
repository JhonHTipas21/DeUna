import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

// “BD” en memoria:
export const users: any[] = []; // {id,name,email,passwordHash,role,createdAt}

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService) {}

  async register(dto: RegisterDto) {
    const exists = users.find(u => u.email === dto.email);
    if (exists) throw new UnauthorizedException('Email ya registrado');
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = {
      id: crypto.randomUUID(),
      name: dto.name,
      email: dto.email,
      role: dto.role,
      passwordHash,
      createdAt: new Date(),
    };
    users.push(user);
    return this.token(user);
  }

  async login(dto: LoginDto) {
    const user = users.find(u => u.email === dto.email);
    if (!user) throw new UnauthorizedException('Credenciales inválidas');
    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Credenciales inválidas');
    return this.token(user);
  }

  token(user: any) {
    const access_token = this.jwt.sign({
      sub: user.id, email: user.email, role: user.role,
    }, { secret: process.env.JWT_SECRET || 'deuna_secret', expiresIn: '7d' });
    return { access_token };
  }
}
