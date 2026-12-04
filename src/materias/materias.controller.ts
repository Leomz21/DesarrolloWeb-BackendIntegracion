import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { MateriasService } from './materias.service.js';
import { CreateMateriaDto } from './dto/create-materia.dto.js';
import { UpdateMateriaDto } from './dto/update-materia.dto.js';
import { QueryMateriasDto } from './dto/query-materias.dto.js';
import { Public, Roles } from '../auth/decorators.js';
import { Rol } from '../usuarios/entities/usuario.entity.js';

@ApiTags('materias')
@Controller('materias') // ruta base: /api/materias
export class MateriasController {
  constructor(private readonly materiasService: MateriasService) {}

  @Public() // consulta pública
  @Get()
  findAll(@Query() filtro: QueryMateriasDto) {
    return this.materiasService.findAll(filtro);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.materiasService.findOne(id);
  }

  @ApiBearerAuth()
  @Roles(Rol.ADMIN) // solo un admin crea/edita/elimina
  @Post()
  create(@Body() dto: CreateMateriaDto) {
    return this.materiasService.create(dto);
  }

  @ApiBearerAuth()
  @Roles(Rol.ADMIN)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMateriaDto) {
    return this.materiasService.update(id, dto);
  }

  @ApiBearerAuth()
  @Roles(Rol.ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.materiasService.remove(id);
  }
}
