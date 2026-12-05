import {it, expect} from 'vitest';
import {page, login, MOLLY} from '../setup.js';

it('Home page displays all posts by default', async () => {
  await login(MOLLY);
  const post1 = await page.waitForSelector('::-p-text(Molly Public Post.)');
  const post2 = await page.waitForSelector('::-p-text(Anna Public Post.)');
  const post3 = await page.waitForSelector('::-p-text(Molly Group 1 Post 1.)');
  expect(post1 && post2 && post3).toBeTruthy();
});

it('Home page displays list of posts sorted by most recent first', async () => {
  await login(MOLLY);
  const post1 = await page.waitForSelector('::-p-text(Molly Public Post.)');
  const post2 = await page.waitForSelector('::-p-text(Anna Public Post.)');
  const box1 = await post1.boundingBox();
  const box2 = await post2.boundingBox();
  expect(box2.y).toBeLessThan(box1.y);
});
