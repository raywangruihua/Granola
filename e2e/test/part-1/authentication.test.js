import {it, expect} from 'vitest';
import {page, login, MOLLY} from '../setup.js';

it('Successful login', async () => {
  await login(MOLLY);
  expect(await page.waitForSelector('button[aria-label="Logout"]'))
      .not.toBeNull();
});
