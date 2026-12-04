import {it, expect} from 'vitest';
import * as setup from './setupTests.js';

it('Rejects unauthenticated request', async () => {
  await setup.request.get('/api/v0/groups')
      .expect(401);
});

it('Rejects invalid authentication tokens', async () => {
  await setup.request.get('/api/v0/groups')
      .set('Cookie', ['authToken=invalid; Path=/; HttpOnly; SameSite=Strict'])
      .expect(401);
});

it('Returns list of group objects', async () => {
  const cookie = await setup.login(setup.MOLLY);
  await setup.request.get('/api/v0/groups')
      .set('Cookie', [cookie])
      .then((res) => expect(res['body']).toHaveLength(3));
});
