import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/todo-page';

test('TodoMVC with POM', async ({ page }) => {

  const todoPage = new TodoPage(page);

  await todoPage.goto();

  // เพิ่ม 3 รายการ
  await todoPage.addTodo('Learn Playwright');
  await todoPage.addTodo('Write Test Script');
  await todoPage.addTodo('Practice Automation');

  // ตรวจสอบว่ามี 3 รายการ
  await expect(todoPage.todoItems).toHaveCount(3);

  // ทำรายการที่ 2 เป็น Completed
  await todoPage.markCompleted(1);
  await expect(todoPage.todoItems.nth(1)).toHaveClass(/completed/);

  // ลบรายการแรก
  await todoPage.deleteTodo(0);

  // ตรวจสอบว่าเหลือ 2 รายการ
  await expect(todoPage.todoItems).toHaveCount(2);

});