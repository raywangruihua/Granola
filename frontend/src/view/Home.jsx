import {useState, useContext, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {UserContext} from '../context/UserContext';

import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import LogoutButton from './components/LogoutButton';
import PostList from './components/PostList';

/**
 * Home page
 * @returns {object} JSX component
 */
function Home() {
  const [posts, setPosts] = useState([]);
  const {user} = useContext(UserContext);
  const navigate = useNavigate();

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
    if (!user) navigate('/login');
    fetchPosts();
  }, [user]);

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant='h6' sx={{flexGrow: 1}}>
            Granola
          </Typography>
          <LogoutButton/>
        </Toolbar>
      </AppBar>
      <Box>
        <PostList posts={posts}/>
      </Box>
    </Box>
  );
};

export default Home;
