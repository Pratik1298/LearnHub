import { MOCK_COURSES } from '../mock-data/mock-courses';
import { countLessons, courseDurationMinutes } from './course-stats';

const [typescriptCourse, signalsCourse, sqlCourse] = MOCK_COURSES;

describe('countLessons', () => {
  it('counts lessons across all modules', () => {
    expect(countLessons(typescriptCourse)).toBe(5);
  });

  it('works for a course with one module', () => {
    expect(countLessons(signalsCourse)).toBe(2);
  });

  it('returns 0 for a course with no modules', () => {
    expect(countLessons(sqlCourse)).toBe(0);
  });
});

describe('courseDurationMinutes', () => {
  it('adds up every lesson in every module', () => {
    expect(courseDurationMinutes(typescriptCourse)).toBe(50);   // 8 + 5 + 12 + 15 + 10
  });

  it('returns 0 for a course with no modules', () => {
    expect(courseDurationMinutes(sqlCourse)).toBe(0);
  });
});