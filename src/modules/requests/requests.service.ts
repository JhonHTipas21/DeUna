import { Inject, Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { Firestore } from 'firebase-admin/firestore'; // ✅

@Injectable()
export class RequestsService {
  constructor(
    @Inject('FIRESTORE')
    private readonly db: Firestore, // ✅
  ) {}

  private col() {
    return this.db.collection('requests');
  }

  private servicesCol() {
    return this.db.collection('services');
  }

  async create(clientId: string, serviceId: string, providerId: string) {
    const svcDoc = await this.servicesCol().doc(serviceId).get();
    if (!svcDoc.exists) throw new NotFoundException('Servicio no encontrado');

    const data = {
      clientId,
      providerId,
      serviceId,
      status: 'PENDING' as const,
      participants: [clientId, providerId],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    const ref = await this.col().add(data);
    const saved = await ref.get();
    return { id: ref.id, ...(saved.data() as any) };
  }

  async accept(providerId: string, id: string) {
    const ref = this.col().doc(id);
    const doc = await ref.get();
    if (!doc.exists) throw new NotFoundException('Solicitud no existe');

    const data = doc.data()!;
    if (data.providerId !== providerId) throw new ForbiddenException('No autorizado');

    await ref.update({
      status: 'ACCEPTED',
      acceptedBy: providerId,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    const updated = await ref.get();
    return { id: updated.id, ...(updated.data() as any) };
  }

  async mine(userId: string) {
    const q = this.col()
      .where('participants', 'array-contains', userId)
      .orderBy('createdAt', 'desc') as FirebaseFirestore.Query;

    const snap = await q.get();
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
  }
}
