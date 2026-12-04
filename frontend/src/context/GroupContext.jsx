import {createContext, useState} from 'react';
import propTypes from 'prop-types';

const GroupContext = createContext('');

/**
 * Group context provider
 * @param {object} props props
 * @param {object} props.children children
 * @returns {object} context provider
 */
function GroupProvider({children}) {
  const [group, setGroup] = useState('');

  return (
    <GroupContext.Provider value={{group, setGroup}}>
      {children}
    </GroupContext.Provider>
  );
}

GroupProvider.propTypes = {
  children: propTypes.node.isRequired,
};

export {GroupProvider, GroupContext};
