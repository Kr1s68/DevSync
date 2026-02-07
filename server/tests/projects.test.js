const request = require('supertest');
const mongoose = require('mongoose');
const { app } = require('../server');
const dbHandler = require('./db_handler');
const Project = require('../models/Project');
const User = require('../models/User');

// Configure test timeouts
jest.setTimeout(30000);

beforeAll(async () => await dbHandler.connect());
afterEach(async () => await dbHandler.clear());
afterAll(async () => await dbHandler.close());

describe('Project Routes', () => {
    
    let user;

    beforeEach(async () => {
        user = await User.create({
            name: 'Test User',
            email: 'test@example.com',
            role: 'product-manager'
        });
    });

    const validProject = {
        name: 'Test Project',
        description: 'A test project description',
        key: 'TP-1',
        members: []
    };

    describe('POST /api/projects', () => {
        test('should create a new project', async () => {
            const projectData = { ...validProject, createdBy: user._id };
            
            const res = await request(app)
                .post('/api/projects')
                .send(projectData);

            expect(res.statusCode).toBe(201);
            expect(res.body.name).toBe(validProject.name);
            expect(res.body.createdBy._id).toBe(user._id.toString());
        });
    });

    describe('GET /api/projects', () => {
        test('should get all projects', async () => {
            await Project.create({ ...validProject, createdBy: user._id });
            await Project.create({ 
                name: 'Another Project', 
                description: 'Desc', 
                key: 'TP-2', 
                createdBy: user._id 
            });

            const res = await request(app).get('/api/projects');

            expect(res.statusCode).toBe(200);
            expect(res.body.length).toBe(2);
        });
    });

    describe('GET /api/projects/:id', () => {
        test('should get a project by id', async () => {
            const project = await Project.create({ ...validProject, createdBy: user._id });

            const res = await request(app).get(`/api/projects/${project._id}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.name).toBe(validProject.name);
        });

        test('should return 404 for non-existent project', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await request(app).get(`/api/projects/${fakeId}`);

            expect(res.statusCode).toBe(404);
        });
    });

    describe('PATCH /api/projects/:id', () => {
        test('should update a project', async () => {
            const project = await Project.create({ ...validProject, createdBy: user._id });
            const updates = { name: 'Updated Project Name' };

            const res = await request(app)
                .patch(`/api/projects/${project._id}`)
                .send(updates);

            expect(res.statusCode).toBe(200);
            expect(res.body.name).toBe(updates.name);
        });
    });

    describe('DELETE /api/projects/:id', () => {
        test('should delete a project', async () => {
            const project = await Project.create({ ...validProject, createdBy: user._id });

            const res = await request(app).delete(`/api/projects/${project._id}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.message).toMatch(/deleted successfully/i);

            const foundProject = await Project.findById(project._id);
            expect(foundProject).toBeNull();
        });
    });
});
