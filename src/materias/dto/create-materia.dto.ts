import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateMateriaDto {
  @IsString() @IsNotEmpty() @MaxLength(20)
  codigo: string;

  @IsString() @IsNotEmpty() @MaxLength(120)
  nombre: string;

  @IsInt() @Min(1) @Max(10)
  creditos: number;

  @IsOptional() @IsString()
  descripcion?: string;
}
