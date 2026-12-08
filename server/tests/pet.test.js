import request from "supertest";
import app from "../app.js";
import { connectToDatabase, closeDatabaseConnection } from "../data/dataMongo.js";

beforeAll(async () => {
    process.env.MONGODB_DB = 'pet_test_db';
    await connectToDatabase();
});

afterAll(async () => {
    await closeDatabaseConnection();
});

describe('Pet API', () => {
    it('This will create a pet', async() => {
        const res = await request(app)
        .post('/api/v1/pets')
        .send({ name: "Test Pet", petType: "Vanilla 2.0" });

        expect(res.status).toBe(201);
        expect(res.body).toBeDefined();
    });

    it("Returning a 404 for a non-existant pet", async () => {
        const res = await request(app).get('/api/v1/pets/6114b4623c0f17c4789fcae8');
        expect(res.status).toBe(404);
    });

    it("Returning a 400 for an invalid ID", async () => {
        const res = await request(app).get('/api/v1/pets/aaaaa');
        expect(res.status).toBe(400);
    });
});