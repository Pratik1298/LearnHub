import { User } from '../models/user.model';

export const MOCK_USERS: User[] = [
  {
    id: 'u-1',
    name: 'Asha Admin',
    email: 'asha@learnhub.dev',
    role: 'admin',
    createdAt: '2026-01-10T09:00:00Z',
  },
  {
    id: 'u-2',
    name: 'Arjun Author',
    email: 'arjun@learnhub.dev',
    role: 'author',
    avatarUrl: 'https://example.com/avatars/arjun.png',
    createdAt: '2026-02-01T09:00:00Z',
  },
  {
    id: 'u-3',
    name: 'Riya Reviewer',
    email: 'riya@learnhub.dev',
    role: 'reviewer',
    createdAt: '2026-02-15T09:00:00Z',
  },
  {
    id: 'u-4',
    name: 'Leo Learner',
    email: 'leo@learnhub.dev',
    role: 'learner',
    createdAt: '2026-03-01T09:00:00Z',
  },
];
