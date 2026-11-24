import {beforeEach, expect, it} from 'vitest';
import {fireEvent, render, screen} from '@testing-library/react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {http, HttpResponse} from 'msw';

import {server, user, mockGoodResponse} from './setupTests.js';
import {UserProvider} from '../context/UserContext';

import Login from '../view/Login';
import Home from '../view/Home';

const URL = 'http://localhost:3010/api/v0/login';

const inputCredentials = () => {
  fireEvent.change(
      screen.getByLabelText('Enter username').querySelector('input'),
      {target: {value: 'test'}},
  );
  fireEvent.change(
      screen.getByLabelText('Enter password').querySelector('input'),
      {target: {value: 'test'}},
  );
};

beforeEach(() => {
  render(
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Login/>}/>
            <Route path='/home' element={<Home/>}/>
          </Routes>
        </BrowserRouter>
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
      http.post(URL, async () => {
        return HttpResponse.json(null, {
          status: 401,
        });
      }),
  );
  inputCredentials();
  await user.click(screen.getByText('Login'));
  expect(await screen.findByText('Invalid username or password'))
      .toBeInTheDocument();
});

it('Succesful login', async () => {
  mockGoodResponse();
  server.use(
      http.post(URL, async () => {
        return HttpResponse.json(null, {
          status: 200,
        });
      }),
  );
  inputCredentials();
  await user.click(screen.getByText('Login'));
  expect(await screen.findByText('Logout')).toBeInTheDocument();
});
