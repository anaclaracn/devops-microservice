const request = require('supertest');
const app = require('../src/app');

describe('GET /health', () => {
  it('deve retornar status ok', async () => {
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
 
describe('API de produtos', () => {
  it('deve listar os produtos', async () => {
    const res = await request(app).get('/api/products');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('deve retornar um produto por id', async () => {
    const res = await request(app).get('/api/products/1');

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('id', 1);
    expect(res.body).toHaveProperty('name');
    expect(res.body).toHaveProperty('price');
  });

  it('deve retornar 404 para produto inexistente', async () => {
    const res = await request(app).get('/api/products/9999');

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  it('deve criar um novo produto', async () => {
    const res = await request(app)
      .post('/api/products')
      .send({ name: 'Monitor', price: 899.9 });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('Monitor');
  });

  it('deve retornar 400 ao criar produto sem campos obrigatórios', async () => {
    const res = await request(app).post('/api/products').send({ name: 'Sem preço' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
