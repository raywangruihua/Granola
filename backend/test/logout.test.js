import {it, expect} from 'vitest';
import {login, request, getCookie} from './setupTest.js';

const user = {
  'username': 'fboarer0',
  'password': 'vQ9?ElQj(',
};

it('Returns expired cookie', async () => {
  let cookie = await login(user);
  await request.post('/api/v0/logout')
      .set('Cookie', [cookie])
      .then((res) => cookie = getCookie(res));
  const expiry = new Date(cookie
      .split('; ')
      .find((value) => value.startsWith('Expires=')));
  expect(expiry.getTime()).toBeLessThanOrEqual(new Date().getTime());
});
