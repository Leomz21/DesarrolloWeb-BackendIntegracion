import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Materia } from './entities/materia.entity.js';
import { CreateMateriaDto } from './dto/create-materia.dto.js';
import { UpdateMateriaDto } from './dto/update-materia.dto.js';
import { QueryMateriasDto } from './dto/query-materias.dto.js';

@Injectable()
export class MateriasService {
  constructor(
    @InjectRepository(Materia)
    private readonly materiasRepo: Repository<Materia>,
  ) {}

  // Mismo formato de respuesta acordado: { data, total, page, limit }
  async findAll({ q, page, limit }: QueryMateriasDto) {
    const [data, total] = await this.materiasRepo.findAndCount({
      where: q ? { nombre: ILike(`%${q}%`) } : {},
      order: { codigo: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { data, total, page, limit };
  }

  async findOne(id: number): Promise<Materia> {
    const materia = await this.materiasRepo.findOneBy({ id });
    if (!materia) {
      throw new NotFoundException(`Materia ${id} no encontrada`);
    }
    return materia;
  }

  create(dto: CreateMateriaDto) {
    const materia = this.materiasRepo.create(dto);
    return this.materiasRepo.save(materia);
  }

  async update(id: number, dto: UpdateMateriaDto) {
    const materia = await this.findOne(id);
    Object.assign(materia, dto);
    return this.materiasRepo.save(materia);
  }

  async remove(id: number): Promise<void> {
    const materia = await this.findOne(id);
    await this.materiasRepo.remove(materia);
  }
}
