import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

import {useState} from 'react';
import {useNavigate} from 'react-router-dom';

/**
 * Login page
 * @returns {object} JSX
 */
function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const onClick = (evt) => {
    evt.preventDefault();
    fetch('http://localhost:3010/api/v0/login', {
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify({
        'username': username,
        'password': password,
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
          navigate('/home');
        });
  };

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      height: '100vh',
    }}>
      <Typography variant='h3'>Granola</Typography>
      <Box sx={{display: 'grid', gridGap: '10px'}}>
        <TextField
          aria-label='Enter username'
          label='Username'
          onChange={(evt) => setUsername(evt.target.value)}
          required
          error={error}
        />
        <TextField
          aria-label='Enter password'
          label='Password'
          type='password'
          onChange={(evt) => setPassword(evt.target.value)}
          required
          error={error}
          helperText={error ? 'Invalid username or password' : ''}
        />
        <Button
          aria-label='Login'
          variant='contained'
          onClick={onClick}
        >
          Login
        </Button>
      </Box>
    </Box>
  );
}

export default Login;
