import {useContext} from 'react';
import {UserContext} from '../../context/UserContext';
import * as model from '../../model/LogoutButton';

import Button from '@mui/material/Button';

/**
 * Logout button
 * @returns {object} JSX component
 */
function LogoutButton() {
  const {updateUser} = useContext(UserContext);

  const logout = async () => {
    await model.logout();
    updateUser(undefined);
  };

  return (
    <Button aria-label='Logout' color='inherit' onClick={logout}>
      Logout
    </Button>
  );
};

export default LogoutButton;
