const request = require('supertest');
const { execSync } = require('child_process');
const path = require('path');

let app;
let server;

beforeAll(async () => {
  // Ensure prisma client is generated and DB is migrated
  execSync('npx prisma generate', { stdio: 'inherit', cwd: path.join(__dirname, '..') });
  execSync('npx prisma migrate dev --name test_init --skip-seed', { stdio: 'inherit', cwd: path.join(__dirname, '..') });
  execSync('node prisma/seed.js', { stdio: 'inherit', cwd: path.join(__dirname, '..') });

  app = require('../src/app');
  server = require('../src/index');
});

afterAll(async () => {
  if (server && server.close) server.close();
});

describe('Students API', () => {
  test('GET /api/students returns 200 and array', async () => {
    const res = await request(app).get('/api/students');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/students invalid age -> 400', async () => {
    const res = await request(app)
      .post('/api/students')
      .send({ name: 'Test User', age: 10, group: 'G9', email: 'test-invalid@example.com' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('message', 'Validation error');
  });

  test('POST /api/students valid -> 201', async () => {
    const res = await request(app)
      .post('/api/students')
      .send({ name: 'Valid User', age: 25, group: 'G9', email: 'validuser@example.com', avatar_url: 'https://example.com/a.png' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body).toHaveProperty('avatar_url');
  });

  test('PUT /api/students/:id non-existing -> 404', async () => {
    const res = await request(app)
      .put('/api/students/999999')
      .send({ name: 'Updated' });
    expect(res.status).toBe(404);
  });

  test('DELETE /api/students/:id existing -> 200', async () => {
    const create = await request(app)
      .post('/api/students')
      .send({ name: 'To Delete', age: 30, group: 'G1', email: 'to-delete@example.com' });
    const id = create.body.id;
    const res = await request(app).delete(`/api/students/${id}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('message');
  });
});


