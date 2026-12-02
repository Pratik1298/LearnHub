/** What someone is allowed to do in LearnHub. */
export type UserRole = 'admin' | 'author' | 'reviewer' | 'learner';

export interface User {
  readonly id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string; // optional: not every user has uploaded a picture
  readonly createdAt: string; // ISO date text, e.g. '2026-11-25T10:00:00Z'
}