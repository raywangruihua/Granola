import {expect, it} from 'vitest';
import jwt from 'jsonwebtoken';

import {request, login, getCookie} from './setupTest.js';

const user = {
  'username': 'fboarer0',
  'password': 'vQ9?ElQj(',
};

it('Rejects invalid credentials', async () => {
  await request.post('/api/v0/login')
      .send({
        'username': 'invalidusername',
        'password': 'invalidpassword',
      })
      .expect(401);
});

it('Accepts valid credentials', async () => {
  await request.post('/api/v0/login')
      .send(user)
      .expect(200);
});

it('Returns HttpOnly token', async () => {
  let cookie;
  await request.post('/api/v0/login')
      .send(user)
      .then((res) => {
        cookie = getCookie(res);
        expect(cookie[0]).toBeDefined();
      });
});

it('Valid JWT', async () => {
  const cookie = await login(user);
  const token = cookie
      .split('; ')
      .find((value) => value.startsWith('authToken='))
      .replace('authToken=', '');
  jwt.verify(token, process.env.SECRET);
});

it('Returns user', async () => {
  await request.post('/api/v0/login')
      .send(user)
      .then((res) =>
        expect(res['body']['username']).toBe(user['username']));
});
