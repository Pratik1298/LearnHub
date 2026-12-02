import { Course } from '../models/course.model';

/** How many lessons a course has, across all its modules. */
export function countLessons(course: Course): number {
  let total = 0;
  for (const courseModule of course.modules) {
    total += courseModule.lessons.length;
  }
  return total;
}

/** Total running time of a course, in minutes. */
export function courseDurationMinutes(course: Course): number {
  let total = 0;
  for (const courseModule of course.modules) {
    for (const lesson of courseModule.lessons) {
      total += lesson.durationMinutes;
    }
  }
  return total;
}
