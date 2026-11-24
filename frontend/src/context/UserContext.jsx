import {createContext, useState} from 'react';
import propTypes from 'prop-types';

const UserContext = createContext(false);

/**
 * Login status context provider
 * @param {object} props props
 * @param {object} props.children children
 * @returns {object} context provider
 */
function UserProvider({children}) {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  const updateUser = (user) => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
    setUser(user);
  };

  const value = {user, updateUser};

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

UserProvider.propTypes = {
  children: propTypes.node.isRequired,
};

export {UserProvider, UserContext};
