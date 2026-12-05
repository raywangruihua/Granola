import propTypes from 'prop-types';

import {useNavigate} from 'react-router-dom';

import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

/**
 * Renders list of groups
 * @param {object} props props
 * @param {Array} props.groups array of groups
 * @returns {object} JSX component
 */
function GroupList({groups}) {
  const navigate = useNavigate();

  return (
    <List>
      <ListItem>
        <ListItemButton
          aria-label='Select all posts'
          onClick={() => navigate('/home')}
        >
          <ListItemText>
            All
          </ListItemText>
        </ListItemButton>
      </ListItem>
      <ListItem>
        <ListItemButton
          aria-label='Select my posts'
          onClick={() => navigate('/home/My Posts')}
        >
          <ListItemText>
            My Posts
          </ListItemText>
        </ListItemButton>
      </ListItem>
      {groups.map((group) => (
        <ListItem key={group['id']}>
          <ListItemButton
            aria-label={`Select ${group['name']} posts`}
            onClick={() => navigate(`/home/${group['name']}`)}
          >
            <ListItemText>
              {group['name']}
            </ListItemText>
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
};

GroupList.propTypes = {
  groups: propTypes.array.isRequired,
};

export default GroupList;
