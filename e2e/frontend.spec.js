// @ts-check
import { test, expect } from '@playwright/test';

const BASE_URL = "http://localhost:5050";

test.describe("Update Task Frontend Test", () => {
  let taskId = '';
  let taskTitle = '';

  test.beforeEach(async ({ request }) => {
    taskTitle = `Frontend Test`
    const res = await request.post(`${BASE_URL}/add-task`, {
      data: {
        title: taskTitle,
        subject: "Math",
        deadline: "2026-10-31",
        description: "Original Description"
      },
    });
    console.log(res.status(), await res.text());
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    const created = body.find(t => t.title === taskTitle).id;
    taskId = created
  });
  test('Update Task', async ({ page, request }) => {
    await page.goto(`${BASE_URL}/editTask.html?id=${taskId}`);

    await expect(page.locator('#title')).toHaveValue(taskTitle);
    await expect(page.locator('#subject')).toHaveValue('Math');

    await page.locator('#title').fill('Frontend Test works');
    await page.locator('#subject').fill('Science');
    await page.locator('#status').selectOption('Complete');
    await page.locator('#deadline').fill('2026-12-25');
    await page.locator('#description').fill('Updated Description success!');

    const dialogPromise = page.waitForEvent('dialog');
    await page.getByRole('button', { name: 'Update' }).click();

    const dialog = await dialogPromise;
    expect(dialog.message()).toBe(`Edited Task: Frontend Test works!`);
    await dialog.accept();

    await expect(page).toHaveURL(/index\.html/);

    const res = await request.get(`${BASE_URL}/tasks/${taskId}`);
    const task = await res.json();
    expect(task.title).toBe('Frontend Test works');
    expect(task.status).toBe('Complete');
  });
})
