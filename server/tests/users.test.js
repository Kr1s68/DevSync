const request = require('supertest');
const mongoose = require('mongoose');
const { app } = require('../server');
const dbHandler = require('./db_handler');
const User = require('../models/User');

// Configure test timeouts
jest.setTimeout(30000);

beforeAll(async () => await dbHandler.connect());
afterEach(async () => await dbHandler.clear());
afterAll(async () => await dbHandler.close());

describe('User Routes', () => {
    
    // Test Data
    const validUser = {
        name: 'John Doe',
        email: 'john@example.com',
        role: 'developer'
    };

    describe('POST /api/users', () => {
        test('should create a new user', async () => {
            const res = await request(app)
                .post('/api/users')
                .send(validUser);

            expect(res.statusCode).toBe(201);
            expect(res.body.name).toBe(validUser.name);
            expect(res.body.email).toBe(validUser.email);
            expect(res.body._id).toBeDefined();
        });
    });

    describe('GET /api/users', () => {
        test('should get all users', async () => {
            await User.create(validUser);
            await User.create({ name: 'Jane', email: 'jane@example.com' });

            const res = await request(app).get('/api/users');

            expect(res.statusCode).toBe(200);
            expect(Array.isArray(res.body)).toBeTruthy();
            expect(res.body.length).toBe(2);
        });
    });

    describe('GET /api/users/:id', () => {
        test('should get a user by id', async () => {
            const user = await User.create(validUser);

            const res = await request(app).get(`/api/users/${user._id}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.name).toBe(validUser.name);
        });

        test('should return 404 for non-existent user', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await request(app).get(`/api/users/${fakeId}`);

            expect(res.statusCode).toBe(404);
        });
    });

    describe('PATCH /api/users/:id', () => {
        test('should update a user', async () => {
            const user = await User.create(validUser);
            const updates = { name: 'John Updated' };

            const res = await request(app)
                .patch(`/api/users/${user._id}`)
                .send(updates);

            expect(res.statusCode).toBe(200);
            expect(res.body.name).toBe(updates.name);
            
            // Verify in DB
            const updatedUser = await User.findById(user._id);
            expect(updatedUser.name).toBe(updates.name);
        });
    });

    describe('DELETE /api/users/:id', () => {
        test('should delete a user', async () => {
            const user = await User.create(validUser);

            const res = await request(app).delete(`/api/users/${user._id}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.message).toMatch(/deleted successfully/i);

            const foundUser = await User.findById(user._id);
            expect(foundUser).toBeNull();
        });
    });
});
