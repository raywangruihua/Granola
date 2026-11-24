import {useContext, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {UserContext} from '../context/UserContext';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import LoginForm from './components/LoginForm';

/**
 * Login page
 * @returns {object} JSX
 */
function Login() {
  const {user} = useContext(UserContext);
  const navigate = useNavigate();


  useEffect(() => {
    if (user) navigate('/home');
  }, [user]);

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      height: '100vh',
    }}>
      <Typography variant='h3'>Granola</Typography>
      <LoginForm/>
    </Box>
  );
}

export default Login;
