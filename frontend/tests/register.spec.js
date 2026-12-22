const { test, expect } = require('@playwright/test');
const API = 'http://localhost:8000/register';

async function mockApi(page) {          // backend is mocked
  const calls = [];
  await page.route(API, async (route) => {
    calls.push(1);
    await route.fulfill({ json: {}, headers: { 'access-control-allow-origin': '*' } });
  });
  return calls;
}

async function openForm(page) {
  await page.goto('/register');
  await page.waitForFunction(() => sessionStorage.getItem('registrationForm') !== null);
}

async function fillDetails(page) {
  await page.getByLabel('Full Name').fill('Test User');
  await page.getByLabel('Email').fill('test.user@example.com');
  await page.getByLabel('Hospital / Institution').fill('City Hospital');
  await page.getByLabel('City').fill('Islamabad');
  await page.getByLabel('Specialization').selectOption('radiologist');
  await page.getByRole('checkbox').check();
}

const password = (page) => page.getByLabel('Password', { exact: true });
const confirm = (page) => page.getByLabel('Confirm Password', { exact: true });
const submit = (page) => page.getByRole('button', { name: 'Register', exact: true }).click();

async function fillForm(page, value = 'Test@12345', second = value) {
  await fillDetails(page);
  await password(page).fill(value);
  await confirm(page).fill(second);
}

test('TC01 valid registration opens login page', async ({ page }) => {
  await mockApi(page);
  await openForm(page);
  await fillForm(page);
  await submit(page);
  await expect(page).toHaveURL(/\/login/);
});

for (const [id, value, rule] of [
  ['TC03', 'Abc@123', 'at least 8 characters'],
  ['TC04', 'abcd@123', 'a capital letter'],
  ['TC05', 'Abcd@xyz', 'a number'],
  ['TC06', 'Abcd1234', 'a special character'],
]) {
  test(`${id} weak password is rejected`, async ({ page }) => {
    const calls = await mockApi(page);
    await openForm(page);
    await fillForm(page, value);
    await submit(page);
    await expect(page.getByText(`Password must contain ${rule}.`)).toBeVisible();
    await expect(page).toHaveURL(/\/register/);
    expect(calls).toHaveLength(0);
  });
}

test('TC11 mismatched passwords are rejected', async ({ page }) => {
  const calls = await mockApi(page);
  await openForm(page);
  await fillForm(page, 'Test@12345', 'Test@12346');
  await submit(page);
  await expect(page.getByText('Passwords do not match.')).toBeVisible();
  expect(calls).toHaveLength(0);
});

test('TC12 weak password is not restored after refresh', async ({ page }) => {
  const calls = await mockApi(page);
  await openForm(page);
  await fillDetails(page);
  await password(page).fill('abcdefgh');
  await page.reload();
  await expect(page.getByLabel('Full Name')).toHaveValue('Test User');
  await expect(password(page)).toHaveValue('');
  await confirm(page).fill('abcdefgh');
  await submit(page);
  expect(calls).toHaveLength(0);
});

test('TC13 password is not kept in browser storage', async ({ page }) => {
  await openForm(page);
  await fillForm(page);
  const saved = await page.evaluate(() => sessionStorage.getItem('registrationForm'));
  expect(saved).not.toContain('Test@12345');
});