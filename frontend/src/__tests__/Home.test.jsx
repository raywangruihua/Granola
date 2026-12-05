import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {beforeAll, afterAll, beforeEach, it, expect, describe} from 'vitest';
import {render, screen, waitFor} from '@testing-library/react';

import {UserProvider} from '../context/UserContext';

import Home from '../view/Home';

import {user} from './setupTests.js';
import * as setup from './setupTests.js';

beforeAll(() => localStorage.setItem('user', '{"username": "mollymember"}'));
afterAll(() => localStorage.clear());
beforeEach(() => {
  setup.mockGroupsResponse();
  setup.mockPostsResponse();
});

const renderHome = () => render(
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/home/:group/' element={<Home/>}/>
          <Route path='/home' element={<Home/>}/>
        </Routes>
      </BrowserRouter>
    </UserProvider>,
);

it('Handles error posts response', async () => {
  setup.mockErrorPostsResponse();
  renderHome();
  await expect(screen.findByText('Molly Public Post.')).rejects.toThrow();
});

it('Handles good all posts response', async () => {
  renderHome();
  expect(await screen.findByText('Anna Public Post.')).toBeInTheDocument();
});

it('Handles error groups response', async () => {
  setup.mockErrorGroupsResponse();
  renderHome();
  await user.click(await screen.findByLabelText('Open groups list'));
  await expect(screen.findByText('Molly Group 1')).rejects.toThrow();
});

it('Handle good groups response', async () => {
  renderHome();
  await user.click(await screen.findByLabelText('Open groups list'));
  expect(await screen.findByText('Molly Group 1')).toBeInTheDocument();
});

describe('Display Molly Group 1 posts only', () => {
  it('Does not display public posts', async () => {
    renderHome();
    await setup.selectMollyGroup1Posts();
    await expect(screen.findByText('Molly Public Post.')).rejects.toThrow();
  });

  it('Does not display Molly Group 2 Post', async () => {
    renderHome();
    await setup.selectMollyGroup1Posts();
    await expect(screen.findByText('Molly Group 2 Post.')).rejects.toThrow();
  });
});

it('Display all posts', async () => {
  renderHome();
  await setup.selectMollyGroup1Posts();
  await user.click(await screen.findByLabelText('Select all posts'));
  expect(await screen.findByText('Anna Public Post.')).toBeInTheDocument();
});

it('Display my posts', async () => {
  renderHome();
  await user.click(await screen.findByLabelText('Open groups list'));
  await user.click(await screen.findByLabelText('Select my posts'));
  const post1 = await screen.findByText('Molly Public Post.');
  const post2 = await screen.findByText('Molly Group 1 Post.');
  expect(post1 && post2).toBeInTheDocument();
});

it('Hide group list', async () => {
  renderHome();
  await setup.selectMollyGroup1Posts();
  await user.click(await screen.findByLabelText('Close groups list'));
  await waitFor(() => {
    expect(screen.getByText('Molly Group 1')).not.toBeVisible();
  });
});
