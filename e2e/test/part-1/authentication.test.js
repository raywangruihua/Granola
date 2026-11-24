import {it, expect} from 'vitest';
import {page, browser, login} from '../setup.js';

const user = {
  'username': 'fboarer0',
  'password': 'vQ9?ElQj(',
};

it('Successful login', async () => {
  await login(user['username'], user['password']);
  expect(await page.waitForSelector('button[aria-label="Logout"]'))
      .not.toBeNull();
});

it('Unsuccessful login', async () => {
  await login('invalid', 'invalid');
  expect(await page.waitForSelector('::-p-text(Invalid username or password)'))
      .not.toBeNull();
});

it('Logout', async () => {
  await login(user['username'], user['password']);
  await page.waitForSelector('button[aria-label="Logout"]');
  await page.click('button[aria-label="Logout"]');
  expect(await page.waitForSelector('button[aria-label="Login"]'))
      .not.toBeNull();
});

it('Unauthenticated route redirects to login page', async () => {
  await page.goto('http://localhost:3000/home');
  expect(await page.waitForSelector('button[aria-label="Login"]'))
      .not.toBeNull();
});

it('Clears cookie on logout', async () => {
  await login(user['username'], user['password']);
  await page.waitForSelector('button[aria-label="Logout"]');
  await page.click('button[aria-label="Logout"]');
  expect(await browser.cookies()).toHaveLength(0);
});

it('Redirect from login to home when authenticated', async () => {
  await login(user['username'], user['password']);
  await page.goto('http://localhost:3000/login');
  expect(await page.waitForSelector('button[aria-label="Logout"]'))
      .not.toBeNull();
});
