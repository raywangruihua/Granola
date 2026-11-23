import {createContext, useState} from 'react';
import propTypes from 'prop-types';

const LoginContext = createContext(false);

/**
 * Login status context provider
 * @param {object} props props
 * @param {object} props.children children
 * @returns {object} context provider
 */
function LoginProvider({children}) {
  const [login, setLogin] = useState(false);

  return (
    <LoginContext.Provider value={{login, setLogin}}>
      {children}
    </LoginContext.Provider>
  );
}

LoginProvider.propTypes = {
  children: propTypes.node.isRequired,
};

export {LoginContext, LoginProvider};
