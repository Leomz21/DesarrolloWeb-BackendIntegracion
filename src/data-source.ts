import 'dotenv/config';
import { DataSource } from 'typeorm';
import { opcionesBD } from './config/database.js';

// La CLI de TypeORM necesita un DataSource exportado por defecto.
export default new DataSource(opcionesBD());
