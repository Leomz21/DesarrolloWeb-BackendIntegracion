import { PartialType } from '@nestjs/swagger';
import { CreateMateriaDto } from './create-materia.dto.js';

// Los mismos campos, todos opcionales (y documentados en Swagger)
export class UpdateMateriaDto extends PartialType(CreateMateriaDto) {}
