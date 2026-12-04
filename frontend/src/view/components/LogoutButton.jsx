import {useContext} from 'react';
import {UserContext} from '../../context/UserContext';

import Button from '@mui/material/Button';

/**
 * Logout button
 * @returns {object} JSX component
 */
function LogoutButton() {
  const {updateUser} = useContext(UserContext);

  const logout = async () => {
    await fetch('http://localhost:3010/api/v0/logout', {
      method: 'POST',
      credentials: 'include',
    });
    updateUser(undefined);
  };

  return (
    <Button aria-label='Logout' color='inherit' onClick={logout}>
      Logout
    </Button>
  );
};

export default LogoutButton;
