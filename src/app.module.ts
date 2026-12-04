import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { opcionesBD } from './config/database.js';
import { FotosModule } from './fotos/fotos.module.js';
import { AlbumesModule } from './albumes/albumes.module.js';
import { UsuariosModule } from './usuarios/usuarios.module.js';
import { AuthModule } from './auth/auth.module.js';
import { MateriasModule } from './materias/materias.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // lee el .env
    TypeOrmModule.forRootAsync({
      // synchronize en desarrollo; en producción, solo migraciones
      useFactory: () => ({ ...opcionesBD(), autoLoadEntities: true }),
    }),
    FotosModule,
    AlbumesModule,
    UsuariosModule,
    AuthModule,
    MateriasModule,
  ],
})
export class AppModule {}
