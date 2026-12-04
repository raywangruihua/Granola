import {beforeEach, expect, it} from 'vitest';
import {render, screen, waitFor} from '@testing-library/react';

import * as setup from '../setupTests.js';

import {UserProvider} from '../../context/UserContext.jsx';
import LogoutButton from '../../view/components/LogoutButton.jsx';

beforeEach(() => setup.mockLogout());

const renderLogoutButton = () => {
  render(
      <UserProvider>
        <LogoutButton/>
      </UserProvider>,
  );
};

it('Renders', () => renderLogoutButton());

it('Clears localStorage on logout', async () => {
  localStorage
      .setItem('user', JSON.stringify({username: setup.MOLLY['username']}));
  renderLogoutButton();
  await setup.user.click(screen.getByText('Logout'));
  await waitFor(() => {
    expect(localStorage.getItem('user')).not.toBe(
        JSON.stringify({username: setup.MOLLY['username']}));
  });
});
