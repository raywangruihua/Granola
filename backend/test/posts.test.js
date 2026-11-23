import {it, expect} from 'vitest';

import {request, login} from './setupTest';

const user = {
  'username': 'maskewh0',
  'password': 'jL7$EM$r~+EudY',
};

it('Rejects unauthenticated requests', async () => {
  await request.get('/api/v0/posts')
      .expect(401);
});

it('Rejects invalid authentication tokens', async () => {
  await request.get('/api/v0/posts')
      .set('Cookie', ['authToken=invalid; Path=/; HttpOnly; SameSite=Strict'])
      .expect(401);
});

it('Accepts valid request', async () => {
  const cookie = await login(user);
  await request.get('/api/v0/posts')
      .set('Cookie', [cookie])
      .expect(200);
});

it('Returns list of post objects', async () => {
  const cookie = await login(user);
  await request.get('/api/v0/posts')
      .set('Cookie', [cookie])
      .then((res) => expect(res['body'] instanceof Array).toBe(true));
});
