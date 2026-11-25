import {beforeEach, it, expect, afterEach} from 'vitest';
import {render, screen} from '@testing-library/react';
import {http, HttpResponse} from 'msw';

import {
  server, user,
  mockGoodResponse, mockLogin, mockLogout,
  login,
} from './setupTests';

import App from '../App';

beforeEach(() => {
  mockGoodResponse();
  mockLogin();
  mockLogout();
});

afterEach(() => localStorage.clear());

it('Successful login', async () => {
  render(<App/>);
  await login();
  expect(await screen.findByText('Logout')).toBeInTheDocument();
});

it('Successful logout', async () => {
  render(<App/>);
  await login();
  await user.click(await screen.findByText('Logout'));
  expect(await screen.findByText('Login')).toBeInTheDocument();
});

it('Handles error posts response', async () => {
  server.use(
      http.get('http://localhost:3010/api/v0/posts', async () => {
        return HttpResponse.json(null, {
          status: 401,
        });
      }),
  );
  render(<App/>);
  await login();
  await expect(screen.findByText('Find me!')).rejects.toThrow();
});

it('Handles good posts response', async () => {
  render(<App/>);
  await login();
  expect(await screen.findByText('Find me!')).toBeInTheDocument();
});
