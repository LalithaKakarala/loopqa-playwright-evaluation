import { test, expect, Page } from "@playwright/test";
import cases from "./data/cases.json";

type Case = {
  id: number;
  app: "Web Application" | "Mobile Application";
  task: string;
  column: "To Do" | "In Progress" | "Done";
  tags: string[];
};

const BASE_URL = "https://animated-gingersnap-8cf7f2.netlify.app/";
const USERNAME = "admin";
const PASSWORD = "password123";

/**
 * Login helper
 */
async function login(page: Page) {
  await page.goto(BASE_URL);

  // Fill login form
  await page.getByLabel(/username/i).fill(USERNAME);
  await page.getByLabel(/password/i).fill(PASSWORD);

  // Submit
  await page.getByRole('button', { name: /sign in/i }).click();

  // Basic check: after login we should see navigation links
  await page.waitForLoadState('networkidle');
}

/**
 * Open the app (Web Application / Mobile Application)
 */

async function openApp(page, appName: string) {
  await page.waitForLoadState("networkidle");

  await page.getByRole("button", {
    name: new RegExp(escapeRegex(appName), "i")
  }).first().click();

  
  await expect(page.getByRole("heading", { name: /^To Do/i })).toBeVisible();
}


/**
 * Verify a task card exists in the correct column and has required tags
 */
async function verifyTask(page: Page, columnName: string, taskTitle: string, tags: string[]) {

  // Find column heading (To Do, In Progress, Done)
  const columnHeading = page.getByRole('heading', {
    name: new RegExp(columnName, "i")
  });

  // Get column container properly
  const columnContainer = columnHeading.locator('xpath=ancestor::div[contains(@class,"flex") or contains(@class,"w-")]');

  // Find task inside column
  const task = columnContainer.getByText(new RegExp(taskTitle, "i"));

  await expect(task).toBeVisible();

  // verify tags
  for (const tag of tags) {
    await expect(
  columnContainer.locator('span', { hasText: new RegExp(tag, "i") }).first()
).toBeVisible();
  }
}


/**
 * Escape text for RegExp
 */
function escapeRegex(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

test.describe("LoopQA Playwright Evaluation - Data Driven", () => {
  for (const c of cases as Case[]) {
    test(`TC${c.id}: ${c.app} | ${c.column} | ${c.task}`, async ({ page }) => {
      await test.step("Login", async () => {
        await login(page);
      });

      await test.step(`Navigate to ${c.app}`, async () => {
        await openApp(page, c.app);
      });

      await test.step("Verify task and tags", async () => {
        await verifyTask(page, c.task, c.column, c.tags);
      });
    });
  }
});