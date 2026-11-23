import {setupServer} from 'msw/node';
import userEvent from '@testing-library/user-event';
import {beforeAll, afterEach, afterAll} from 'vitest';

const server = setupServer();
const user = userEvent.setup();

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

export {server, user};
