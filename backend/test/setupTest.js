import {afterAll, beforeAll} from 'vitest';
import supertest from 'supertest';

import * as db from './db.js';
import app from '../src/app.js';

let server;
export let request;

beforeAll(() => {
  server = app;
  server.listen();
  request = supertest(server);
  return db.reset();
});

afterAll(async () => {
  db.close();
  await server.close();
});

export const login = async (user) => {
  let cookie;
  await request.post('/api/v0/login')
      .send(user)
      .then((res) => {
        cookie = getCookie(res);
      });
  return cookie;
};

export const getCookie = (res) => {
  return res['header']['set-cookie']
      .find((value) => value.startsWith('authToken='));
};
