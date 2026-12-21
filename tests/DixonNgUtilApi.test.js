const request = require("supertest");
const { app, server } = require("../index")

afterAll(() => server.close());

describe("Task management API", () => {
    let taskId;

    it('POST /add-task should create a task', async () => {
        const newTask = {
            title: "API Test",
            subject: "Api subject",
            deadline: "2026-12-20",
            description: "API test description"
        };
        const res = await request(app).post('/add-task').send(newTask);
        expect(res.body.some(r => r.title === newTask.title)).toBe(true);
        taskId = res.body[res.body.length - 1].id;
    })
    it('PUT /edit-tasks/:id should update task', async () => {
        const updated = {
            title: "API Test update",
            subject: "Subject API",
            status: "Complete",
            deadline: "2026-12-25",
            description: "This will be the updated description"
        };
        const res = await request(app).put(`/edit-tasks/${taskId}`).send(updated);
        expect(res.status).toBe(200);
        expect(res.body.tasks.title).toBe('API Test update');
    });
})