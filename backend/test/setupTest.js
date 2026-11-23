import {afterAll, beforeAll} from 'vitest';
import supertest from 'supertest';

import * as db from './db.js';
import app from '../src/app.js';

let server;
let request;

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

const login = async (user) => {
  let cookie;
  await request.post('/api/v0/login')
      .send(user)
      .then((res) => {
        cookie = res['header']['set-cookie'].find((value) =>
          value.startsWith('authToken='));
      });
  return cookie;
};

export {request, login};
