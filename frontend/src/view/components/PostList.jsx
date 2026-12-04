import propTypes from 'prop-types';

import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ListItemText from '@mui/material/ListItemText';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import * as model from '../../model/PostList';

/**
 * Renders list of posts, does not sort the posts in any order
 * @param {object} props props
 * @param {Array} props.posts array of posts
 * @returns {object} JSX component
 */
function PostList({posts}) {
  return (
    <List>
      {posts.map((post) => (
        <ListItem key={post['id']}>
          <ListItemAvatar>
            <AccountCircleIcon/>
          </ListItemAvatar>
          <ListItemText
            primary={
              <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
                <Typography>{post['username']}</Typography>
                <Typography>{model.resolveTime(post['time'])}</Typography>
              </Box>
            }
            secondary={post['content']}
          />
        </ListItem>
      ))}
    </List>
  );
}

PostList.propTypes = {
  posts: propTypes.array.isRequired,
};

export default PostList;
