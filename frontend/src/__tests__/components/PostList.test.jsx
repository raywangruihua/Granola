import {beforeAll, vi, beforeEach, it, expect, afterAll} from 'vitest';
import {render, screen} from '@testing-library/react';

import PostList from '../../view/components/PostList';

const now = new Date();
now.setUTCFullYear(2026);
now.setUTCMonth(11, 21);
now.setUTCHours(20, 12, 0, 0);

const todayPM = new Date(now);
todayPM.setUTCHours(19);

const todayNoon = new Date(now);
todayNoon.setUTCHours(12);

const last12MthAM = new Date(now);
last12MthAM.setUTCMonth(5);
last12MthAM.setUTCHours(7);

const moreThanAYearAgo = new Date(now);
moreThanAYearAgo.setUTCFullYear(2024);

const posts = [
  {
    'id': '4d054284-2b86-4534-b589-a0ee32fa1bb5',
    'author': 'kbrockwell2q',
    'time': todayPM.toISOString(),
    'content': 'Exploring a new idea.',
  },
  {
    'id': '4d054284-2b86-4534-b589-a0ee32fa1bb0',
    'author': 'easteregg',
    'time': todayNoon.toISOString(),
    'content': 'This is an easter egg.',
  },
  {
    'id': 'a9bf5ca6-3462-4768-93e4-fe0e370ef9c1',
    'author': 'hcammiemile2r',
    'time': last12MthAM.toISOString(),
    'content': 'A great day for a walk.',
  },
  {
    'id': '11b50c60-bdb6-4666-bae6-528118df8cd6',
    'author': 'ealesbrook2s',
    'time': moreThanAYearAgo.toISOString(),
    'content': 'Finished my latest project.',
  },
];

beforeAll(() => {
  vi.useFakeTimers();
  vi.setSystemTime(now);
});

afterAll(() => {
  vi.useRealTimers();
});

beforeEach(() => render(<PostList posts={posts}/>));

it('Renders', () => {});

it('Displays author', async () => {
  expect(screen.queryByText('kbrockwell2q')).toBeInTheDocument();
});

it('Displays content', async () => {
  expect(screen.queryByText('Finished my latest project.')).toBeInTheDocument();
});

it('Today PM', () => {
  expect(screen.queryByText('Today @ 7:12pm')).toBeInTheDocument();
});

it('Last 12 months AM', () => {
  expect(screen.queryByText('Jun 21 @ 7:12am')).toBeInTheDocument();
});

it('More than 1 year ago', () => {
  expect(screen.queryByText('More than a year ago')).toBeInTheDocument();
});

it('12:00pm', () => {
  expect(screen.queryByText('Today @ 12:12pm')).toBeInTheDocument();
});
