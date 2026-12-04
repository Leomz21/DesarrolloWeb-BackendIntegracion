import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Materia } from './entities/materia.entity.js';
import { MateriasService } from './materias.service.js';
import { MateriasController } from './materias.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Materia])],
  controllers: [MateriasController],
  providers: [MateriasService],
})
export class MateriasModule {}
