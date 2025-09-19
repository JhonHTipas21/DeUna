import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { Firestore } from 'firebase-admin/firestore'; // ✅
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @Inject('FIRESTORE')
    private readonly db: Firestore, // ✅
  ) {}

  private col() {
    return this.db.collection('services');
  }

  async list(category?: string) {
    let q = this.col().orderBy('createdAt', 'desc') as FirebaseFirestore.Query;
    if (category) q = q.where('category', '==', category);
    const snap = await q.get();
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
  }

  async create(ownerId: string, dto: CreateServiceDto) {
    const data = {
      ...dto,
      ownerId,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    };
    const ref = await this.col().add(data);
    const saved = await ref.get();
    return { id: ref.id, ...(saved.data() as any) };
  }

  async get(id: string) {
    const doc = await this.col().doc(id).get();
    if (!doc.exists) throw new NotFoundException('Service not found');
    return { id: doc.id, ...(doc.data() as any) };
  }
}
