import { Injectable } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto';

export const servicesStore: any[] = []; // {id,title,description,category,price,location,ownerId,createdAt}

@Injectable()
export class ServicesService {
  list(category?: string) {
    return category ? servicesStore.filter(s => s.category === category) : [...servicesStore].reverse();
  }
  create(ownerId: string, dto: CreateServiceDto) {
    const item = { id: crypto.randomUUID(), ownerId, createdAt: new Date(), ...dto };
    servicesStore.push(item);
    return item;
  }
  get(id: string) { return servicesStore.find(s => s.id === id); }
}
