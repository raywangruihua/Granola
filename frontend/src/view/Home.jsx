import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';

import {useNavigate} from 'react-router-dom';

/**
 * Home page
 * @returns {object} JSX component
 */
function Home() {
  const navigate = useNavigate();

  const onClick = () => {
    navigate('/login');
  };

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Button
            color='inherit'
            aria-label='Logout'
            onClick={onClick}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Home;
