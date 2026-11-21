import {it, expect} from 'vitest';
import {page, login} from '../setup.js';

it('Login', async () => {
  await login();
  await page.waitForSelector('button[aria-label="Logout"]');
  expect(await page.$('button[aria-label="Logout"]')).not.toBeNull();
});

it('Logout', async () => {
  await login();
  await page.waitForSelector('button[aria-label="Logout"]');
  await page.click('button[aria-label="Logout"]');
  await page.waitForSelector('button[aria-label="Login"]');
  expect(await page.$('button[aria-label="Login"')).not.toBeNull();
});
