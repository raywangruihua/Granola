import {it, expect} from 'vitest';
import {page, login} from '../setup.js';

const user = {
  'username': 'fboarer0',
  'password': 'vQ9?ElQj(',
};

it('Login', async () => {
  await login(user['username'], user['password']);
  expect(await page.waitForSelector('button[aria-label="Logout"]'))
      .not.toBeNull();
});

it('Errors when invalid username or password', async () => {
  await login('invalid', 'invalid');
  expect(await page.waitForSelector('::-p-text(Invalid username or password)'))
      .not.toBeNull();
});

it('Logout', async () => {
  await login(user['username'], user['password']);
  await page.waitForSelector('button[aria-label="Logout"]');
  await page.click('button[aria-label="Logout"]');
  expect(await page.waitForSelector('button[aria-label="Login"'))
      .not.toBeNull();
});

// it('Login page redirects to home page if logged in', async () => {
//   await login(user['username'], user['password']);
//   await page.goto('http://localhost:3000/login');
//   expect(await page.waitForSelector('button[aria-label="Logout"'))
//       .not.toBeNull();
// });

it('Home page displays list of posts sorted by date', async () => {
  await login(user['username'], user['password']);
  const post1 = await page
      .waitForSelector('::-p-text(This post should come before the other.)');
  const post2 = await page
      .waitForSelector('::-p-text(This post should come after the other.)');
  const box1 = await post1.boundingBox();
  const box2 = await post2.boundingBox();
  expect(box1.y).toBeLessThan(box2.y);
});

// it('Home page does not display anything when not authenticated', async () =>
// {
//   await login(user['username'], user['password']);
//   await page.waitForSelector('button[aria-label="Logout"]');
//   await page.click('button[aria-label="Logout"]');
//   await page.goto('http://localhost:3000/home');
//   expect(await page
//       .waitForSelector('::-p-text(This post should come before the other.'))
//       .toBeNull();
// });
