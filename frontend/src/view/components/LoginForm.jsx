import {useState, useContext} from 'react';
import {UserContext} from '../../context/UserContext';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

/**
 * Login form
 * @returns {object} JSX component
 */
function LoginForm() {
  const [error, setError] = useState(false);

  const {updateUser} = useContext(UserContext);

  const onSubmit = (evt) => {
    evt.preventDefault();
    const form = new FormData(evt.target);
    fetch('http://localhost:3010/api/v0/login', {
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify({
        'username': form.get('Username'),
        'password': form.get('Password'),
      }),
      headers: {
        'Content-Type': 'application/json',
      },
    })
        .then((res) => {
          if (!res.ok) {
            setError(true);
            return;
          }
          return res.json();
        })
        .then((user) => {
          if (user) updateUser(user);
        });
  };

  return (
    <form onSubmit={onSubmit}>
      <Box sx={{display: 'grid', gridGap: '10px'}}>
        <TextField
          aria-label='Enter username'
          label='Username'
          name='Username'
          autoComplete='username'
          required
          error={error}
        />
        <TextField
          aria-label='Enter password'
          label='Password'
          name='Password'
          type='password'
          autoComplete='password'
          required
          error={error}
          helperText={error ? 'Invalid username or password' : ''}
        />
        <Button
          aria-label='Login'
          variant='contained'
          type='submit'
        >
          Login
        </Button>
      </Box>
    </form>
  );
};

export default LoginForm;
