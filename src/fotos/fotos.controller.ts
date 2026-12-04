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
import { FotosService } from './fotos.service.js';
import { CreateFotoDto } from './dto/create-foto.dto.js';
import { UpdateFotoDto } from './dto/update-foto.dto.js';
import { QueryFotosDto } from './dto/query-fotos.dto.js';
import { Public, Roles, UsuarioActual } from '../auth/decorators.js';
import { Rol } from '../usuarios/entities/usuario.entity.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('fotos')
@Controller('fotos') // ruta base: /fotos
export class FotosController {
  constructor(private readonly fotosService: FotosService) {}

  @Public() // la galería es pública: se puede ver sin iniciar sesión
  @Get()
  findAll(@Query() filtro: QueryFotosDto) {
    return this.fotosService.findAll(filtro);
  }

  @ApiBearerAuth()
  @Post()
  create(
    @Body() dto: CreateFotoDto,
    @UsuarioActual() usuario: { sub: number },
  ) {
    return this.fotosService.create(dto, usuario.sub);
  }

  @ApiBearerAuth()
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFotoDto,
    @UsuarioActual() usuario: { sub: number; rol: Rol },
  ) {
    return this.fotosService.update(id, dto, usuario);
  }

  @ApiBearerAuth()
  @Roles(Rol.ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.fotosService.remove(id);
  }
}