import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import PostList from './PostList';

import {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';

/**
 * Home page
 * @returns {object} JSX component
 */
function Home() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  const onClick = () => {
    navigate('/login');
  };

  const fetchPosts = () => {
    fetch('http://localhost:3010/api/v0/posts', {
      method: 'GET',
      credentials: 'include',
    })
        .then((res) => {
          if (!res.ok) {
            throw res;
          }
          return res.json();
        })
        .then((data) => {
          setPosts(data);
        })
        .catch((err) => {
          setPosts([]);
        });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant='h6' sx={{flexGrow: 1}}>
            Granola
          </Typography>
          <Button color='inherit' aria-label='Logout' onClick={onClick}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      <Box>
        <PostList posts={posts}/>
      </Box>
    </Box>
  );
};

export default Home;
