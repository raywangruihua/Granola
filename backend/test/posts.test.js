import {it, expect} from 'vitest';
import {request, login, MOLLY} from './setupTests.js';

it('Rejects unauthenticated requests', async () => {
  await request.get('/api/v0/posts')
      .expect(401);
});

it('Rejects invalid authentication tokens', async () => {
  await request.get('/api/v0/posts')
      .set('Cookie', ['authToken=invalid; Path=/; HttpOnly; SameSite=Strict'])
      .expect(401);
});

it('Returns all posts', async () => {
  const cookie = await login(MOLLY);
  await request.get('/api/v0/posts')
      .set('Cookie', [cookie])
      .then((res) => expect(res.body).toHaveLength(14));
});

it('Returns group posts', async () => {
  const cookie = await login(MOLLY);
  await request.get('/api/v0/posts')
      .query({group: 'Molly Group 1'})
      .set('Cookie', [cookie])
      .then((res) => expect(res.body).toHaveLength(4));
});

it('Rejects request if user is not a member of a group', async () => {
  const cookie = await login(MOLLY);
  await request.get('/api/v0/posts')
      .query({group: 'Mysterious Group'})
      .set('Cookie', [cookie])
      .expect(401);
});

it('Returns user posts', async () => {
  const cookie = await login(MOLLY);
  await request.get('/api/v0/posts')
      .query({group: 'My Posts'})
      .set('Cookie', [cookie])
      .then((res) => expect(res.body).toHaveLength(13));
});
