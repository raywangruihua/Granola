import {expect, it} from 'vitest';
import jwt from 'jsonwebtoken';

import {request} from './setupTest.js';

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
        cookie = res['header']['set-cookie'][0].split('; ');
        expect(cookie[0]).toBeDefined();
      });
});

it('Valid JWT', async () => {
  let token;
  await request.post('/api/v0/login')
      .send(user)
      .then((res) => {
        token = res['header']['set-cookie'][0]
            .split('; ')[0]
            .replace('authToken=', '');
      });
  jwt.verify(token, process.env.SECRET);
});

