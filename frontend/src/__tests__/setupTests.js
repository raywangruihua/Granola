import {setupServer} from 'msw/node';
import userEvent from '@testing-library/user-event';
import {screen} from '@testing-library/react';
import {http, HttpResponse} from 'msw';
import {beforeAll, afterEach, afterAll} from 'vitest';

const server = setupServer();
const user = userEvent.setup();

const mockLogin = () => {
  server.use(
      http.post('http://localhost:3010/api/v0/login', async () => {
        return HttpResponse.json({'username': 'mollymember'}, {
          status: 200,
          headers: {
            'Set-Cookie': 'authToken=mockToken; Path=/; ',
          },
        });
      }),
  );
};

const mockLogout = () => {
  server.use(
      http.post('http://localhost:3010/api/v0/logout', async () => {
        return HttpResponse.json(null, {
          status: 200,
          headers: {
            'Set-Cookie': 'authToken=; Path=/; ' +
            'Expires=Thu, 01 Jan 1970 00:00:00 GMT',
          },
        });
      }),
  );
};

const mockGoodResponse = () => {
  server.use(
      http.get('http://localhost:3010/api/v0/posts', async () => {
        return HttpResponse.json(
            [
              {
                'id': 'e4847ee3-c635-48cd-8ad8-c6167083a7de',
                'username': 'user123',
                'time': '2026-09-29T22:36:13Z',
                'content': 'Find me!',
              },
            ],
            {
              status: 200,
            });
      }),
  );
};

const login = async () => {
  await user.type(screen
      .getByLabelText('Enter username')
      .querySelector('input'), 'mollymember');
  await user.type(screen
      .getByLabelText('Enter password')
      .querySelector('input'), 'password123');
  await user.click(screen.getByText('Login'));
};

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

export {server, user, mockLogin, mockLogout, mockGoodResponse, login};
