import {setupServer} from 'msw/node';
import userEvent from '@testing-library/user-event';
import {screen} from '@testing-library/react';
import {http, HttpResponse} from 'msw';
import {beforeAll, afterEach, afterAll} from 'vitest';
import {URL} from 'node:url';

export const MOLLY = {
  'username': 'molly@books.com',
  'password': 'mollymember',
};

export const server = setupServer();
export const user = userEvent.setup();

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

export const mockLogin = () => {
  server.use(
      http.post('http://localhost:3010/api/v0/login', async () => {
        return HttpResponse.json({'username': MOLLY['username']}, {
          status: 200,
          headers: {
            'Set-Cookie': 'authToken=mockToken; Path=/; HttpOnly',
          },
        });
      }),
  );
};

export const mockLogout = () => {
  server.use(
      http.post('http://localhost:3010/api/v0/logout', async () => {
        return HttpResponse.json(null, {
          status: 200,
          headers: {
            'Set-Cookie': 'authToken=; Path=/; ' +
            'Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly',
          },
        });
      }),
  );
};

export const mockErrorGroupsResponse = () => {
  server.use(
      http.get('http://localhost:3010/api/v0/groups', async () => {
        return HttpResponse.json(null, {status: 401});
      }),
  );
};

export const mockGroupsResponse = () => {
  server.use(
      http.get('http://localhost:3010/api/v0/groups', async () => {
        return HttpResponse.json(
            [
              {
                'id': '23bfb6d0-41fb-4c62-9405-8aca5f0d8c64',
                'name': 'Molly Group 1',
              },
              {
                'id': '34604ed8-94fa-491d-9774-2a26704d0b72',
                'name': 'Molly Group 2',
              },
              {
                'id': 'f4a1acdc-1e32-42af-bbb0-33e9a1f907cf',
                'name': 'Molly Group 3',
              },
            ],
            {
              status: 200,
            },
        );
      }),
  );
};

export const mockErrorPostsResponse = () => {
  server.use(
      http.get('http://localhost:3010/api/v0/posts', async () => {
        return HttpResponse.json(null, {
          status: 401,
        });
      }),
  );
};

export const mockPostsResponse = () => {
  server.use(
      http.get('http://localhost:3010/api/v0/posts', async ({request}) => {
        const group = new URL(request.url).searchParams.get('group');

        if (group === 'Molly Group 1') {
          return HttpResponse.json(
              [
                {
                  'id': 'a5299efc-af0b-4df3-b730-a1a286e7cd74',
                  'author': 'molly@books.com',
                  'group': {
                    'id': '23bfb6d0-41fb-4c62-9405-8aca5f0d8c64',
                    'name': 'Molly Group 1',
                  },
                  'time': '2026-07-02T06:04:47Z',
                  'content': 'Molly Group 1 Post.',
                },
              ],
              {
                status: 200,
              });
        }

        return HttpResponse.json(
            [
              {
                'id': 'e4847ee3-c635-48cd-8ad8-c6167083a7de',
                'author': 'molly@books.com',
                'time': '2024-02-13T20:08:37Z',
                'content': 'Molly Public Post.',
              },
              {
                'id': '08193ec4-5bc6-4b06-b786-52c6811ab687',
                'author': 'anna@books.com',
                'time': '2024-04-18T00:46:06Z',
                'content': 'Anna Public Post.',
              },
              {
                'id': 'a5299efc-af0b-4df3-b730-a1a286e7cd74',
                'author': 'molly@books.com',
                'group': {
                  'id': '23bfb6d0-41fb-4c62-9405-8aca5f0d8c64',
                  'name': 'Molly Group 1',
                },
                'time': '2026-07-02T06:04:47Z',
                'content': 'Molly Group 1 Post.',
              },
              {
                'id': '852cec72-69dc-4bc7-922b-d067ddace1bd',
                'author': 'molly@books.com',
                'group': {
                  'id': '34604ed8-94fa-491d-9774-2a26704d0b72',
                  'name': 'Molly Group 2',
                },
                'time': '2026-09-11T12:19:17Z',
                'content': 'Molly Group 2 Post.',
              },
              {
                'id': '90fa9394-50c1-4049-a99a-aea75b9a01a7',
                'author': 'molly@books.com',
                'group': {
                  'id': 'f4a1acdc-1e32-42af-bbb0-33e9a1f907cf',
                  'name': 'Molly Group 3',
                },
                'time': '2026-05-09T14:45:10Z',
                'content': 'Molly Group 3 Post',
              },
            ],
            {
              status: 200,
            });
      }),
  );
};

export const login = async () => {
  await user.type(screen
      .getByLabelText('Enter username')
      .querySelector('input'), MOLLY['username']);
  await user.type(screen
      .getByLabelText('Enter password')
      .querySelector('input'), MOLLY['password']);
  await user.click(screen.getByText('Login'));
};

export const selectMollyGroup1Posts = async () => {
  await user.click(await screen.findByLabelText('Open groups list'));
  await user.click(await screen.findByLabelText('Select Molly Group 1 posts'));
};
