import {beforeEach, it, expect, afterEach} from 'vitest';
import {render, screen} from '@testing-library/react';

import * as setup from './setupTests.js';

import App from '../App';

beforeEach(() => {
  setup.mockLogin();
  setup.mockLogout();
  setup.mockGroupsResponse();
  setup.mockPostsResponse();
});

afterEach(() => localStorage.clear());

it('Successful login', async () => {
  render(<App/>);
  await setup.login();
  expect(await screen.findByText('Logout')).toBeInTheDocument();
});

it('Successful logout', async () => {
  render(<App/>);
  await setup.login();
  await setup.user.click(await screen.findByText('Logout'));
  expect(await screen.findByText('Login')).toBeInTheDocument();
});
