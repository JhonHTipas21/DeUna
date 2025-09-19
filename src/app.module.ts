import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ServicesModule } from './modules/services/services.module';
import { RequestsModule } from './modules/requests/requests.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { FirebaseModule } from './firebase/firebase.module'; // ✅ Firebase

@Module({
  imports: [
    // Carga variables de entorno a nivel global (lee .env en la raíz)
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
    }),

    // Inicializa Firebase (global)
    FirebaseModule,

    // Servir archivos estáticos desde /public en la raíz del proyecto
    ServeStaticModule.forRoot({
      // __dirname está en /dist; sube un nivel para llegar a la raíz y luego /public
      rootPath: join(__dirname, '..', 'public'),
      exclude: ['/api*', '/docs*'], // deja fuera API y swagger
    }),

    // Tus features
    AuthModule,
    UsersModule,
    ServicesModule,
    RequestsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
