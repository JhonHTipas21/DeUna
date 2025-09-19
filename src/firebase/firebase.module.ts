import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';

@Global()
@Module({
  providers: [
    {
      provide: 'FIREBASE_ADMIN',
      useFactory: (config: ConfigService) => {
        if (admin.apps.length === 0) {
          const projectId =
            config.get<string>('FIREBASE_PROJECT_ID') || 'deuna-e0f33';

          const clientEmail =
            config.get<string>('FIREBASE_CLIENT_EMAIL') ||
            'firebase-adminsdk-fbsvc@deuna-e0f33.iam.gserviceaccount.com';

          let privateKey = config.get<string>('FIREBASE_PRIVATE_KEY') || '';
          // Soporta dos formatos:
          // - Con "\n" escapados (reemplaza a saltos reales)
          // - Con saltos reales (no tocar)
          if (privateKey.includes('\\n')) {
            privateKey = privateKey.replace(/\\n/g, '\n');
          }

          if (!privateKey.trim()) {
            throw new Error('FIREBASE_PRIVATE_KEY no está definida. Verifica tu .env');
          }

          const databaseURL =
            config.get<string>('FIREBASE_DATABASE_URL') ||
            'https://deuna-e0f33-default-rtdb.firebaseio.com';

          admin.initializeApp({
            credential: admin.credential.cert({
              projectId,
              clientEmail,
              privateKey,
            }),
            databaseURL,
          });
        }
        return admin.app();
      },
      inject: [ConfigService],
    },
    {
      provide: 'FIRESTORE',
      useFactory: (app: admin.app.App) => app.firestore(),
      inject: ['FIREBASE_ADMIN'],
    },
    {
      provide: 'REALTIME_DB',
      useFactory: (app: admin.app.App) => app.database(),
      inject: ['FIREBASE_ADMIN'],
    },
  ],
  exports: ['FIREBASE_ADMIN', 'FIRESTORE', 'REALTIME_DB'],
})
export class FirebaseModule {}
