import {expect, it} from 'vitest';
import {render, screen, waitFor} from '@testing-library/react';

import {user, mockLogout} from '../setupTests.js';
import {UserProvider} from '../../context/UserContext.jsx';

import LogoutButton from '../../view/components/LogoutButton.jsx';

const renderLogoutButton = () => {
  render(
      <UserProvider>
        <LogoutButton/>
      </UserProvider>,
  );
};

it('Renders', () => renderLogoutButton());

it('Clears cookie on logout', async () => {
  document['cookie'] = 'authToken=mockToken; Path=/';
  mockLogout();
  renderLogoutButton();
  await user.click(screen.getByText('Logout'));
  waitFor(() => expect(document['cookie']).toBe(''));
});
