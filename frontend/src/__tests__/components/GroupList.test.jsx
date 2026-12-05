import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {beforeEach, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';

import GroupList from '../../view/components/GroupList';

const groups = [
  {
    'id': 'some-id',
    'name': 'Group 1',
  },
];

beforeEach(() => render(
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<GroupList groups={groups}/>}/>
      </Routes>
    </BrowserRouter>,
));

it('Renders', () => {});

it('Displays all posts group', () => {
  expect(screen.queryByText('All')).toBeInTheDocument();
});

it('Displays groups', () => {
  expect(screen.queryByText('Group 1')).toBeInTheDocument();
});
