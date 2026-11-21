import {afterEach, beforeAll, afterAll, beforeEach, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {setupServer} from 'msw/node';
import {http, HttpResponse} from 'msw';

import {user} from './setupTests.js';
import Login from '../view/Login';

const URL = '/api/v0/login';

const server = setupServer();

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

beforeEach(() => render(<Login/>));

it('Renders', () => {});

it('Username field exists', () => {
  expect(screen.queryByLabelText('Enter username')).toBeInTheDocument();
});

it('Password field exists', () => {
  expect(screen.queryByLabelText('Enter password')).toBeInTheDocument();
});

it('Login button exists', () => {
  expect(screen.queryByLabelText('Login')).toBeInTheDocument();
});

it('Errors when invalid username or password', async () => {
  server.use(http.post(URL, async () => HttpResponse.json({}, {status: 401})));
  const usernameInput = await screen.getByLabelText('Enter username');
  const passwordInput = await screen.getByLabelText('Enter password');
  const loginButton = await screen.getByLabelText('Login');
  await user.type(usernameInput, 'invalid_username');
  await user.type(passwordInput, 'invalid_password');
  await user.click(loginButton);
  expect(screen.queryByText('Invalid username or password'))
      .toBeInTheDocument();
});
