import { Injectable } from '@nestjs/common';
import { users } from '../auth/auth.service';

@Injectable()
export class UsersService {
  me(id: string) {
    const u = users.find(x => x.id === id);
    if (!u) return null;
    const { passwordHash, ...safe } = u;
    return safe;
  }
  all() {
    return users.map(({ passwordHash, ...safe }) => safe);
  }
}
