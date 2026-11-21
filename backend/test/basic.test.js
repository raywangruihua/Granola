import {it} from 'vitest';

import {request} from './setupTest.js';

it('Rejects invalid endpoint', async () => {
  await request.get('/api/v0/invalidendpoint')
      .expect(404);
});
