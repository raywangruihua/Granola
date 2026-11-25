import {it} from 'vitest';
import {render} from '@testing-library/react';

import {BrowserRouter, Routes, Route} from 'react-router-dom';

import Login from '../view/Login';

it('Renders', () => render(
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
      </Routes>
    </BrowserRouter>,
));
