// Put common test artefacts here, e.g. a shared beforeEach()

import {beforeAll} from 'vitest';
import userEvent from '@testing-library/user-event';

let user;

beforeAll(() => {
  user = userEvent.setup();
});

export {user};
