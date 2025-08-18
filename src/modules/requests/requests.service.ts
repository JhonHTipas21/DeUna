import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { servicesStore } from '../services/services.service';

export const requestsStore: any[] = []; // {id,clientId,providerId,serviceId,status,createdAt}

@Injectable()
export class RequestsService {
  create(clientId: string, serviceId: string, providerId: string) {
    const svc = servicesStore.find(s => s.id === serviceId);
    if (!svc) throw new NotFoundException('Servicio no encontrado');
    const r = { id: crypto.randomUUID(), clientId, providerId, serviceId, status: 'PENDING', createdAt: new Date() };
    requestsStore.push(r);
    return r;
  }
  accept(providerId: string, id: string) {
    const r = requestsStore.find(x => x.id === id);
    if (!r) throw new NotFoundException('Solicitud no existe');
    if (r.providerId !== providerId) throw new ForbiddenException('No autorizado');
    r.status = 'ACCEPTED';
    return r;
  }
  mine(userId: string) {
    return requestsStore.filter(r => r.clientId === userId || r.providerId === userId).reverse();
  }
}
