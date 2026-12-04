import {expect, it} from 'vitest';
import jwt from 'jsonwebtoken';

import * as setup from './setupTests.js';

it('Rejects invalid credentials', async () => {
  await setup.request.post('/api/v0/login')
      .send(setup.IVAN)
      .expect(401);
});

it('Accepts valid credentials', async () => {
  await setup.request.post('/api/v0/login')
      .send(setup.MOLLY)
      .expect(200);
});

it('Returns HttpOnly token', async () => {
  let cookie;
  await setup.request.post('/api/v0/login')
      .send(setup.MOLLY)
      .then((res) => {
        cookie = setup.getCookie(res);
        expect(cookie[0]).toBeDefined();
      });
});

it('Valid JWT', async () => {
  const cookie = await setup.login(setup.MOLLY);
  const token = cookie
      .split('; ')
      .find((value) => value.startsWith('authToken='))
      .replace('authToken=', '');
  jwt.verify(token, process.env.SECRET);
});

it('Returns user', async () => {
  await setup.request.post('/api/v0/login')
      .send(setup.MOLLY)
      .then((res) =>
        expect(res['body']['username']).toBe(setup.MOLLY['username']));
});
