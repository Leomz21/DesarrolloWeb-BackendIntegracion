import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Album } from '../../albumes/entities/album.entity.js';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';
import { Etiqueta } from './etiqueta.entity.js';

@Entity('fotos')
export class Foto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string | null;

  @Column({ type: 'real', default: 0 })
  calificacion: number;

  @Column()
  ruta: string; // URL de la imagen

  @Column({ type: 'text', nullable: true })
  fotografo: string | null;

  // N:1  Muchas fotos pertenecen a un álbum
  @ManyToOne(() => Album, (album) => album.fotos, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  album: Album | null;

  // N:1  Cada foto tiene un autor (el usuario que la creó)
  @ManyToOne(() => Usuario, { nullable: true, onDelete: 'SET NULL' })
  autor: Usuario | null;

  // N:M  Una foto tiene muchas etiquetas y viceversa
  @ManyToMany(() => Etiqueta, (etiqueta) => etiqueta.fotos)
  @JoinTable({
    name: 'fotos_etiquetas',
    joinColumn: { name: 'foto_id' },
    inverseJoinColumn: { name: 'etiqueta_id' },
  })
  etiquetas: Etiqueta[];

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;
}