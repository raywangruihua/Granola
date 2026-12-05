import {it, expect} from 'vitest';
import {page, login, MOLLY} from '../setup.js';

it('Home page displays all posts by default', async () => {
  await login(MOLLY);
  const post1 = await page.waitForSelector('::-p-text(Molly Public Post.)');
  const post2 = await page.waitForSelector('::-p-text(Anna Public Post.)');
  const post3 = await page.waitForSelector('::-p-text(Molly Group 1 Post.)');
  const post4 = await page.waitForSelector('::-p-text(Molly Group 2 Post.)');
  const post5 = await page.waitForSelector('::-p-text(Molly Group 3 Post.)');
  expect(post1 && post2 && post3 && post4 && post5).not.toBe(null);
});

it('Home page displays list of posts sorted by most recent first', async () => {
  await login(MOLLY);
  const post1 = await page.waitForSelector('::-p-text(Molly Public Post.)');
  const post2 = await page.waitForSelector('::-p-text(Anna Public Post.)');
  const box1 = await post1.boundingBox();
  const box2 = await post2.boundingBox();
  expect(box2.y).toBeLessThan(box1.y);
});
