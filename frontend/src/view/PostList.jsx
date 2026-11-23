import propTypes from 'prop-types';

import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ListItemText from '@mui/material/ListItemText';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/**
 * Renders array of posts
 * @param {object} props props
 * @param {Array} props.posts array of posts
 * @returns {object} JSX component
 */
function PostList({posts}) {
  const now = new Date();

  const startOfToday = new Date(now);
  startOfToday.setUTCHours(0, 0, 0, 0);

  const startOf1YearAgo = new Date(now);
  startOf1YearAgo.setUTCFullYear(startOf1YearAgo.getUTCFullYear() - 1);

  const resolveTime = (time) => {
    const parsed = new Date(time);
    if (parsed >= startOfToday) {
      return `Today @ ${convert(parsed)}`;
    } else if (parsed > startOf1YearAgo) {
      return `${months[parsed.getUTCMonth()]} ${parsed.getUTCDate()} ` +
             `@ ${convert(parsed)}`;
    } else {
      return 'More than a year ago';
    }
  };

  const convert = (parsed) => {
    const hours = parsed.getUTCHours();
    const minutes = parsed.getUTCMinutes();
    if (hours > 12) {
      return `${hours - 12}:${minutes}pm`;
    } else if (hours === 12) {
      return `${hours}:${minutes}pm`;
    } else {
      return `${hours}:${minutes}am`;
    }
  };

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
                <Typography>{resolveTime(post['time'])}</Typography>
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
