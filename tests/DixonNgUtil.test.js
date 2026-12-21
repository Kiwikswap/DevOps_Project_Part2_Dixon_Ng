const fs = require('fs').promises;
const { title } = require('process');
const { editTasks } = require('../utils/DixonNgUtil');

jest.mock('fs', () => ({
    promises: {
        readFile: jest.fn(),
        writeFile: jest.fn(),
    }
}));

describe("Unit Tests for utils", () => {
    beforeEach(() => {
        jest.resetAllMocks();
    });

    it("editTasks should update a task", async () => {
        const mockData = JSON.stringify([
            {
                title: "DevOps Project Part 2",
                subject: "Devops",
                status: "Incompleted",
                deadline: "2026-12-18",
                description: "The start of the Solo Project for DevOps",
                id: 1794840375165206
            }
        ]);
        fs.readFile.mockResolvedValue(mockData);
        fs.writeFile.mockResolvedValue();

        const req = { params: { id: 1794840375165206 }, body: { title: "Updated Task"} };
        const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
        await editTasks(req, res);
        expect(res.status).toHaveBeenCalledWith(200);
        const response = res.json.mock.calls[0][0];
        expect(response.message).toEqual('Task Updated!');
        expect(response.tasks.title).toEqual('Updated Task');
    });
});