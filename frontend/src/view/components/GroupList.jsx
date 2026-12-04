import {useContext} from 'react';
import propTypes from 'prop-types';

import {GroupContext} from '../../context/GroupContext';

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
  const {setGroup} = useContext(GroupContext);

  return (
    <List>
      <ListItem>
        <ListItemButton
          aria-label='Select all posts'
          onClick={() => setGroup('')}
        >
          <ListItemText>
            All
          </ListItemText>
        </ListItemButton>
      </ListItem>
      {groups.map((group) => (
        <ListItem key={group['id']}>
          <ListItemButton
            aria-label={`Select ${group['name']} posts`}
            onClick={() => setGroup(group['name'])}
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
