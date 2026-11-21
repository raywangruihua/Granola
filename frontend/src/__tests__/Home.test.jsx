import {beforeEach, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';

import Home from '../view/Home';

beforeEach(() => render(<Home/>));

it('Renders', () => {});

it('Logout button exists', () => {
  expect(screen.queryByLabelText('Logout')).toBeInTheDocument();
});
