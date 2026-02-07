const request = require('supertest');
const mongoose = require('mongoose');
const { app } = require('../server');
const dbHandler = require('./db_handler');
const Task = require('../models/Task');
const Project = require('../models/Project');
const User = require('../models/User');

// Configure test timeouts
jest.setTimeout(30000);

beforeAll(async () => await dbHandler.connect());
afterEach(async () => await dbHandler.clear());
afterAll(async () => await dbHandler.close());

describe('Task Routes', () => {
    
    let user;
    let project;

    beforeEach(async () => {
        user = await User.create({
            name: 'Test Coder',
            email: 'coder@example.com',
            role: 'developer'
        });

        project = await Project.create({
            name: 'Test Project',
            description: 'A test project',
            key: 'TP-1',
            createdBy: user._id,
            members: [user._id]
        });
    });

    const validTask = {
        title: 'Fix Bug',
        description: 'Fix the login bug',
        status: 'todo',
        priority: 'high',
        dueDate: new Date().toISOString()
    };

    describe('POST /api/tasks', () => {
        test('should create a new task', async () => {
            const taskData = { 
                ...validTask, 
                assignee: user._id,
                project: project._id,
                createdBy: user._id
            };
            
            const res = await request(app)
                .post('/api/tasks')
                .send(taskData);

            expect(res.statusCode).toBe(201);
            expect(res.body.title).toBe(validTask.title);
            expect(res.body.project._id).toBe(project._id.toString());
            expect(res.body.assignee._id).toBe(user._id.toString());
        });
    });

    describe('GET /api/tasks', () => {
        test('should get all tasks', async () => {
            await Task.create({ ...validTask, assignee: user._id, project: project._id, createdBy: user._id });
            await Task.create({ ...validTask, title: 'Another Task', assignee: user._id, project: project._id, createdBy: user._id });

            const res = await request(app).get('/api/tasks');

            expect(res.statusCode).toBe(200);
            expect(res.body.length).toBe(2);
        });
    });

    describe('GET /api/tasks/project/:projectId', () => {
        test('should get tasks for a specific project', async () => {
            const task1 = await Task.create({ ...validTask, assignee: user._id, project: project._id, createdBy: user._id });
            
            // Create another project and task
            const otherProject = await Project.create({ name: 'Other', key: 'OTH', createdBy: user._id });
            await Task.create({ ...validTask, title: 'Other Task', project: otherProject._id, createdBy: user._id });

            const res = await request(app).get(`/api/tasks/project/${project._id}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.length).toBe(1);
            expect(res.body[0]._id).toBe(task1._id.toString());
        });
    });

    describe('GET /api/tasks/:id', () => {
        test('should get a task by id', async () => {
            const task = await Task.create({ ...validTask, assignee: user._id, project: project._id, createdBy: user._id });

            const res = await request(app).get(`/api/tasks/${task._id}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.title).toBe(validTask.title);
        });

        test('should return 404 for non-existent task', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await request(app).get(`/api/tasks/${fakeId}`);

            expect(res.statusCode).toBe(404);
        });
    });

    describe('PATCH /api/tasks/:id', () => {
        test('should update a task', async () => {
            const task = await Task.create({ ...validTask, assignee: user._id, project: project._id, createdBy: user._id });
            const updates = { status: 'done' };

            const res = await request(app)
                .patch(`/api/tasks/${task._id}`)
                .send(updates);

            expect(res.statusCode).toBe(200);
            expect(res.body.status).toBe('done');
        });
    });

    describe('DELETE /api/tasks/:id', () => {
        test('should delete a task', async () => {
            const task = await Task.create({ ...validTask, assignee: user._id, project: project._id, createdBy: user._id });

            const res = await request(app).delete(`/api/tasks/${task._id}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.message).toMatch(/deleted successfully/i);

            const foundTask = await Task.findById(task._id);
            expect(foundTask).toBeNull();
        });
    });
});
