/*
#######################################################################
#
# Copyright (C) 2020-2026  David C. Harrison. All right reserved.
#
# You may not use, distribute, publish, or modify this code without
# the express written permission of the copyright holder.
#
#######################################################################
*/

import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {UserProvider} from './context/UserContext';
import {GroupProvider} from './context/GroupContext';

import Login from './view/Login';
import Home from './view/Home';

/**
 * Simple component with no state.
 * @returns {object} JSX
 */
function App() {
  return (
    <UserProvider>
      <GroupProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Login/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/home' element={<Home/>}/>
          </Routes>
        </BrowserRouter>
      </GroupProvider>
    </UserProvider>
  );
}

export default App;
