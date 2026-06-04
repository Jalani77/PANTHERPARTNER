import type { Course, Assignment, Term, GradingCategory } from "@/lib/types";

export const MOCK_TERMS: Term[] = [
  {
    id: "term-1",
    user_id: "demo-user-123",
    term_name: "Summer 2026",
    start_date: "2026-06-01",
    end_date: "2026-08-15",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const MOCK_COURSES: Course[] = [
  {
    id: "course-1",
    term_id: "term-1",
    user_id: "demo-user-123",
    course_code: "CHEM 201",
    course_name: "Organic Chemistry I",
    credit_hours: 4,
    grading_scale_json: {
      A: 90,
      B: 80,
      C: 70,
      D: 60,
      F: 0
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "course-2",
    term_id: "term-1",
    user_id: "demo-user-123",
    course_code: "PSYCH 101",
    course_name: "Introduction to Psychology",
    credit_hours: 3,
    grading_scale_json: {
      A: 90,
      B: 80,
      C: 70,
      D: 60,
      F: 0
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "course-3",
    term_id: "term-1",
    user_id: "demo-user-123",
    course_code: "ENGLISH 301",
    course_name: "American Literature",
    credit_hours: 3,
    grading_scale_json: {
      A: 90,
      B: 80,
      C: 70,
      D: 60,
      F: 0
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "course-4",
    term_id: "term-1",
    user_id: "demo-user-123",
    course_code: "DATA 250",
    course_name: "Data Science Fundamentals",
    credit_hours: 2,
    grading_scale_json: {
      A: 90,
      B: 80,
      C: 70,
      D: 60,
      F: 0
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const MOCK_ASSIGNMENTS: (Assignment & {
  courses: { id: string; course_code: string; course_name: string } | null;
})[] = [
  {
    id: "assign-1",
    course_id: "course-1",
    user_id: "demo-user-123",
    title: "Midterm Exam",
    due_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    category_name: "Exams",
    points_possible: 100,
    points_earned: null,
    status: "pending",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    courses: {
      id: "course-1",
      course_code: "CHEM 201",
      course_name: "Organic Chemistry I"
    }
  },
  {
    id: "assign-2",
    course_id: "course-2",
    user_id: "demo-user-123",
    title: "Lab Report",
    due_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    category_name: "Assignments",
    points_possible: 50,
    points_earned: null,
    status: "pending",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    courses: {
      id: "course-2",
      course_code: "PSYCH 101",
      course_name: "Introduction to Psychology"
    }
  },
  {
    id: "assign-3",
    course_id: "course-3",
    user_id: "demo-user-123",
    title: "Essay on Whitman",
    due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    category_name: "Papers",
    points_possible: 100,
    points_earned: null,
    status: "pending",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    courses: {
      id: "course-3",
      course_code: "ENGLISH 301",
      course_name: "American Literature"
    }
  },
  {
    id: "assign-4",
    course_id: "course-1",
    user_id: "demo-user-123",
    title: "Problem Set 3",
    due_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    category_name: "Homework",
    points_possible: 25,
    points_earned: null,
    status: "pending",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    courses: {
      id: "course-1",
      course_code: "CHEM 201",
      course_name: "Organic Chemistry I"
    }
  },
  {
    id: "assign-5",
    course_id: "course-4",
    user_id: "demo-user-123",
    title: "Data Analysis Project",
    due_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    category_name: "Projects",
    points_possible: 200,
    points_earned: null,
    status: "pending",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    courses: {
      id: "course-4",
      course_code: "DATA 250",
      course_name: "Data Science Fundamentals"
    }
  }
];

export const MOCK_GRADING_CATEGORIES: GradingCategory[] = [
  {
    id: "cat-1",
    course_id: "course-1",
    user_id: "demo-user-123",
    category_name: "Exams",
    weight_percentage: 40,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "cat-2",
    course_id: "course-1",
    user_id: "demo-user-123",
    category_name: "Assignments",
    weight_percentage: 40,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "cat-3",
    course_id: "course-1",
    user_id: "demo-user-123",
    category_name: "Participation",
    weight_percentage: 20,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];
