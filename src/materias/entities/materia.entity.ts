import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('materias')
export class Materia {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20, unique: true })
  codigo: string; // ej. "MAT101"

  @Column({ length: 120 })
  nombre: string;

  @Column({ type: 'int' })
  creditos: number;

  @Column({ type: 'text', nullable: true })
  descripcion: string | null;

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;
}
