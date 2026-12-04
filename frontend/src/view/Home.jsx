import {useState, useContext, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';

import {UserContext} from '../context/UserContext';
import {GroupContext} from '../context/GroupContext';

import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Drawer from '@mui/material/Drawer';

import {styled} from '@mui/material/styles';

import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

import LogoutButton from './components/LogoutButton';
import PostList from './components/PostList';
import GroupList from './components/GroupList';

// reference: https://mui.com/material-ui/react-drawer/
const DrawerHeader = styled('div')(({theme}) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: 'flex-end',
}));

/**
 * Home page
 * @returns {object} JSX component
 */
function Home() {
  const [posts, setPosts] = useState([]);
  const [groups, setGroups] = useState([]);
  const [open, setOpen] = useState(false);

  const {user} = useContext(UserContext);
  const {group} = useContext(GroupContext);

  const navigate = useNavigate();

  const fetchURL = (url) => {
    return fetch(url, {
      method: 'GET',
      credentials: 'include',
    })
        .then((res) => {
          if (!res.ok) {
            throw res;
          }
          return res.json();
        });
  };

  const fetchPosts = () => {
    const url = group ? `http://localhost:3010/api/v0/posts?group=${group}` : 'http://localhost:3010/api/v0/posts';
    fetchURL(url)
        .then((data) => setPosts(data))
        .catch((err) => setPosts([]));
  };

  const fetchGroups = () => {
    fetchURL('http://localhost:3010/api/v0/groups')
        .then((data) => setGroups(data))
        .catch((err) => setGroups([]));
  };

  useEffect(() => {
    if (!user) navigate('/login');
    fetchPosts();
    fetchGroups();
  }, [user, group]);

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            aria-label='Open groups list'
            onClick={() => setOpen(true)}
          >
            <MenuIcon/>
          </IconButton>
          <Typography variant='h6' sx={{flexGrow: 1}}>
            Granola
          </Typography>
          <LogoutButton/>
        </Toolbar>
      </AppBar>
      <Drawer variant='persistent' anchor='left' open={open}>
        <DrawerHeader>
          <IconButton
            aria-label='Close groups list'
            onClick={() => setOpen(false)}
          >
            <ChevronLeftIcon/>
          </IconButton>
        </DrawerHeader>
        <GroupList groups={groups}/>
      </Drawer>
      <Box>
        <PostList posts={posts}/>
      </Box>
    </Box>
  );
};

export default Home;
