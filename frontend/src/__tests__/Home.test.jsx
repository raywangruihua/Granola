import {expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {http, HttpResponse} from 'msw';

import {server} from './setupTests.js';

import Home from '../view/Home';
import Login from '../view/Login';

const URL = 'http://localhost:3010/api/v0/posts';
const POSTS = [
  {
    'id': 'e4847ee3-c635-48cd-8ad8-c6167083a7de',
    'username': 'user123',
    'time': '2026-09-29T22:36:13Z',
    'content': 'Find me!',
  },
];

const renderHome = () => {
  render(
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
        </Routes>
      </BrowserRouter>,
  );
};

it('Renders', () => renderHome());

it('Logout button exists', () => {
  renderHome();
  expect(screen.queryByLabelText('Logout')).toBeInTheDocument();
});

it('Handles error response', async () => {
  server.use(
      http.get(URL, async () => {
        return HttpResponse.json({}, {
          status: 401,
        });
      }),
  );
  renderHome();
  await expect(screen.findByText('Find me!')).rejects.toThrow();
});

it('Handles good response', async () => {
  server.use(
      http.get(URL, async () => {
        return HttpResponse.json(POSTS, {
          status: 200,
        });
      }),
  );
  renderHome();
  expect(await screen.findByText('Find me!')).toBeInTheDocument();
});

it('Redirects on logout', async () => {
  renderHome();
  await screen.getByText('Logout').click();
  expect(await screen.findByText('Login')).toBeInTheDocument();
});
