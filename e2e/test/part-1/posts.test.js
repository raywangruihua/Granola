import {it, expect} from 'vitest';
import {page, login} from '../setup.js';

const user = {
  'username': 'fboarer0',
  'password': 'vQ9?ElQj(',
};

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
