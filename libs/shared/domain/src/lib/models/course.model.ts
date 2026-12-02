/** Where a course is in the publishing workflow. */
export type CourseStatus = 'draft' | 'in_review' | 'published' | 'archived';

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

export type LessonType = 'video' | 'article' | 'quiz';

export interface Lesson {
  readonly id: string;
  title: string;
  type: LessonType;
  durationMinutes: number;
}

/** A group of lessons inside a course ("Module 1: Getting started"). */
export interface CourseModule {
  readonly id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  readonly id: string;
  slug: string; // URL-friendly name: 'intro-to-typescript'
  title: string;
  summary: string;
  category: string;
  level: CourseLevel;
  status: CourseStatus;
  tags: string[];
  modules: CourseModule[];
  authorId: string; // the User who wrote it
  reviewerId: string | null; // null = no reviewer assigned yet
  version: number;
  readonly createdAt: string;
  updatedAt: string;
  publishedAt?: string; // only exists once the course has been published
}