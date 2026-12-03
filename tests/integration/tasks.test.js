process.env.DB_PATH = ':memory:';

const request = require('supertest');
const app = require('../../src/app');
const db = require('../../src/database');

beforeEach(() => {
    db.exec('DELETE FROM tasks');
});

afterAll(() => {
    db.close();
    delete process.env.DB_PATH;
});

describe('API de TaskFlow', () => {

    test('GET /health responde correctamente', async () => {
        const response = await request(app).get('/health');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('OK');
    });

    test('GET /api/tasks devuelve las tareas', async () => {
        const response = await request(app).get('/api/tasks');

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    test('POST crea una tarea correctamente', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({
                title: 'Prueba DevOps',
                description: 'Tarea de integración'
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.title).toBe('Prueba DevOps');
    });

    test('POST rechaza una tarea sin título', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({ title: '' });

        expect(response.statusCode).toBe(400);
    });

    test('PATCH permite completar una tarea', async () => {
        const created = await request(app)
            .post('/api/tasks')
            .send({ title: 'Completar tarea' });

        const id = created.body.id;

        const response = await request(app)
            .patch(`/api/tasks/${id}`)
            .send({ completed: true });

        expect(response.statusCode).toBe(200);

        const tasks = await request(app).get('/api/tasks');

        expect(tasks.body[0].completed).toBe(1);
    });

    test('DELETE permite eliminar una tarea', async () => {
        const created = await request(app)
            .post('/api/tasks')
            .send({ title: 'Eliminar tarea' });

        const id = created.body.id;

        const response = await request(app)
            .delete(`/api/tasks/${id}`);

        expect(response.statusCode).toBe(200);

        const tasks = await request(app).get('/api/tasks');

        expect(tasks.body).toHaveLength(0);
    });

    test('DELETE devuelve 404 si no existe la tarea', async () => {
        const response = await request(app)
            .delete('/api/tasks/999999');

        expect(response.statusCode).toBe(404);
    });

});
