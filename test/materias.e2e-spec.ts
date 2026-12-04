import { afterAll, beforeAll, describe, it } from 'vitest';
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { configurarApp } from '../src/app.setup.js';

describe('API de materias (e2e)', () => {
  let app: INestApplication;
  let token: string;

  beforeAll(async () => {
    const modulo = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = modulo.createNestApplication();
    configurarApp(app);
    await app.init();

    const res = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email: 'admin@album.com', password: 'Admin12345' });
    token = res.body.access_token;
  });

  afterAll(() => app.close());

  it('GET /api/materias → 200 (pública y paginada)', () =>
    request(app.getHttpServer()).get('/api/materias').expect(200));

  it('GET /api/materias/999999 → 404', () =>
    request(app.getHttpServer()).get('/api/materias/999999').expect(404));

  it('POST /api/materias sin token → 401', () =>
    request(app.getHttpServer()).post('/api/materias').send({}).expect(401));

  it('POST /api/materias con datos inválidos → 400', () =>
    request(app.getHttpServer())
      .post('/api/materias')
      .set('Authorization', `Bearer ${token}`)
      .send({ codigo: '', nombre: '', creditos: 99 })
      .expect(400));

  it('POST + DELETE con admin → 201 y 204', async () => {
    const creada = await request(app.getHttpServer())
      .post('/api/materias')
      .set('Authorization', `Bearer ${token}`)
      .send({ codigo: `E2E-${Date.now()}`, nombre: 'Materia e2e', creditos: 3 })
      .expect(201);

    await request(app.getHttpServer())
      .delete(`/api/materias/${creada.body.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204);
  });
});
