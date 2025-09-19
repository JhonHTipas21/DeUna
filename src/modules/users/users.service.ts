import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { Firestore } from 'firebase-admin/firestore'; // ✅ importa la clase real

@Injectable()
export class UsersService {
  constructor(
    @Inject('FIRESTORE')
    private readonly db: Firestore, // ✅ usa Firestore (no FirebaseFirestore.Firestore)
  ) {}

    // ... resto igual
  private col() {
    return this.db.collection('users');
  }

  private sanitize(user: any) {
    if (!user) return user;
    const { passwordHash, ...safe } = user;
    return safe;
  }

  async all() {
    const snap = await this.col().orderBy('createdAt', 'desc').get();
    return snap.docs.map((d) => ({ id: d.id, ...this.sanitize(d.data()) }));
  }

  async me(id: string) {
    const doc = await this.col().doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...this.sanitize(doc.data()) };
  }

  async findAll() {
    return this.all();
  }

  async findById(id: string) {
    const doc = await this.col().doc(id).get();
    if (!doc.exists) throw new NotFoundException('User not found');
    return { id: doc.id, ...this.sanitize(doc.data()) };
  }

  async createOrUpdateFromAuth(payload: {
    id: string; email: string; name?: string; role?: string;
  }) {
    const { id, ...rest } = payload;
    const ref = this.col().doc(id);
    const doc = await ref.get();

    const now = admin.firestore.FieldValue.serverTimestamp();

    if (doc.exists) {
      await ref.set({ ...rest, updatedAt: now }, { merge: true });
    } else {
      await ref.set({ ...rest, createdAt: now, updatedAt: now }, { merge: true });
    }

    const saved = await ref.get();
    return { id: saved.id, ...this.sanitize(saved.data()) };
  }
}
