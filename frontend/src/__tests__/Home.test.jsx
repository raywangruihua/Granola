import {expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {http, HttpResponse} from 'msw';

import {server, mockLogout, mockGoodResponse} from './setupTests.js';
import {UserProvider} from '../context/UserContext.jsx';

import Home from '../view/Home';
import Login from '../view/Login';

const URL = 'http://localhost:3010/api/v0/posts';

const renderHome = () => {
  localStorage.setItem('user', JSON.stringify({'username': 'user123'}));
  render(
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/home' element={<Home/>}/>
            <Route path='/login' element={<Login/>}/>
          </Routes>
        </BrowserRouter>
      </UserProvider>,
  );
};

it('Renders', () => {
  mockGoodResponse();
  renderHome();
});

it('Handles error response', async () => {
  server.use(
      http.get(URL, async () => {
        return HttpResponse.json(null, {
          status: 401,
        });
      }),
  );
  renderHome();
  await expect(screen.findByText('Find me!')).rejects.toThrow();
});

it('Handles good response', async () => {
  mockGoodResponse();
  renderHome();
  expect(await screen.findByText('Find me!')).toBeInTheDocument();
});

it('Logout button exists', () => {
  mockGoodResponse();
  renderHome();
  expect(screen.queryByLabelText('Logout')).toBeInTheDocument();
});

it('Redirects on logout', async () => {
  mockGoodResponse();
  mockLogout();
  renderHome();
  await screen.getByText('Logout').click();
  expect(await screen.findByText('Login')).toBeInTheDocument();
});
