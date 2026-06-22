const request = require('supertest');
const app = require('../server');

describe('Matrix Calculator API - Integration Tests', () => {
    let server;

    beforeAll(() => {
        server = app.listen(0);
    });

    afterAll((done) => {
        server.close(done);
    });

    describe('GET /', () => {
        test('возвращает HTML страницу', async () => {
            const response = await request(server).get('/');
            expect(response.status).toBe(200);
            expect(response.headers['content-type']).toMatch(/html/);
        });
    });

    describe('POST /api/calc', () => {
        describe('операция det', () => {
            test('вычисляет определитель 2x2', async () => {
                const response = await request(server)
                    .post('/api/calc')
                    .send({ type: 'det', a: [[1, 2], [3, 4]] });
                expect(response.status).toBe(200);
                expect(response.body.success).toBe(true);
                expect(response.body.data).toBe(-2);
            });

            test('вычисляет определитель 3x3', async () => {
                const response = await request(server)
                    .post('/api/calc')
                    .send({ type: 'det', a: [[6, 1, 1], [4, -2, 5], [2, 8, 7]] });
                expect(response.status).toBe(200);
                expect(response.body.data).toBe(-306);
            });
        });

        describe('операция mul', () => {
            test('умножает две матрицы', async () => {
                const response = await request(server)
                    .post('/api/calc')
                    .send({
                        type: 'mul',
                        a: [[1, 2], [3, 4]],
                        b: [[5, 6], [7, 8]]
                    });
                expect(response.status).toBe(200);
                expect(response.body.success).toBe(true);
                expect(response.body.data).toEqual([[19, 22], [43, 50]]);
            });
        });

        describe('операция inv', () => {
            test('находит обратную матрицу', async () => {
                const response = await request(server)
                    .post('/api/calc')
                    .send({ type: 'inv', a: [[4, 7], [2, 6]] });
                expect(response.status).toBe(200);
                expect(response.body.success).toBe(true);
                expect(response.body.data).toBeDefined();
            });
        });

        describe('обработка ошибок', () => {
            test('возвращает ошибку для неизвестной операции', async () => {
                const response = await request(server)
                    .post('/api/calc')
                    .send({ type: 'unknown', a: [[1, 2], [3, 4]] });
                expect(response.status).toBe(400);
                expect(response.body.success).toBe(false);
            });

            test('возвращает ошибку для некорректных данных', async () => {
                const response = await request(server)
                    .post('/api/calc')
                    .send({ type: 'det', a: 'not a matrix' });
                expect(response.status).toBe(400);
                expect(response.body.success).toBe(false);
            });

            test('возвращает ошибку для неквадратной матрицы при det', async () => {
                const response = await request(server)
                    .post('/api/calc')
                    .send({ type: 'det', a: [[1, 2, 3], [4, 5, 6]] });
                expect(response.status).toBe(400);
                expect(response.body.success).toBe(false);
            });
        });
    });
});
