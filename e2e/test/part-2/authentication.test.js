import {it, expect} from 'vitest';
import {page, browser, login, MOLLY, IVAN} from '../setup.js';

it('Unsuccessful login', async () => {
  await login(IVAN);
  expect(await page.waitForSelector('::-p-text(Invalid username or password)'))
      .not.toBeNull();
});

it('Unauthenticated route redirects to login page', async () => {
  await page.goto('http://localhost:3000/home');
  expect(await page.waitForSelector('button[aria-label="Login"]'))
      .not.toBeNull();
});

it('Redirects authenticated user from login screen to home screen',
    async () => {
      await login(MOLLY);
      await page.goto('http://localhost:3000/login');
      expect(await page.waitForSelector('button[aria-label="Logout"]'))
          .not.toBeNull();
    });

it('Logout', async () => {
  await login(MOLLY);
  await page.waitForSelector('button[aria-label="Logout"]');
  await page.click('button[aria-label="Logout"]');
  expect(await page.waitForSelector('button[aria-label="Login"]'))
      .not.toBeNull();
});

it('Logout clears cookie', async () => {
  await login(MOLLY);
  await page.waitForSelector('button[aria-label="Logout"]');
  await page.click('button[aria-label="Logout"]');
  await page.waitForSelector('button[aria-label="Login"]');
  expect(await browser.cookies()).toHaveLength(0);
});
