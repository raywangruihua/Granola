import {beforeEach, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {http, HttpResponse} from 'msw';

import {server, login} from '../setupTests';
import {UserProvider} from '../../context/UserContext';

import LoginForm from '../../view/components/LoginForm';

beforeEach(() => {
  render(
      <UserProvider>
        <LoginForm/>
      </UserProvider>,
  );
});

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

it('Unsuccesful login', async () => {
  server.use(
      http.post('http://localhost:3010/api/v0/login', async () => {
        return HttpResponse.json(null, {
          status: 401,
        });
      }),
  );
  await login();
  expect(await screen.findByText('Invalid username or password'))
      .toBeInTheDocument();
});
