import {it} from 'vitest';
import * as setup from './setupTests.js';

it('Reject invalid credentials', async () => {
  await setup.request.post('/api/v0/logout')
      .send(setup.IVAN)
      .expect(401);
});

it('Rejects invalid authentication tokens', async () => {
  await setup.request.post('/api/v0/logout')
      .set('Cookie', ['authToken=invalid; Path=/; HttpOnly; SameSite=Strict'])
      .expect(401);
});

it('Accepts valid authentication token', async () => {
  const cookie = await setup.login(setup.MOLLY);
  await setup.request.post('/api/v0/logout')
      .set('Cookie', [cookie])
      .expect(200);
});
