export type DemoTerm = {
  id: string;
  term_name: string;
  start_date: string;
  end_date: string;
};

export type DemoGradingCategory = {
  id: string;
  category_name: string;
  weight_percentage: number;
};

export type DemoAssignmentStatus = "pending" | "submitted" | "graded";

export type DemoAssignment = {
  id: string;
  title: string;
  due_date: string | null;
  category_id: string;
  category_name: string;
  points_possible: number;
  points_earned: number | null;
  status: DemoAssignmentStatus;
};

export type DemoCourse = {
  id: string;
  term_id: string;
  course_code: string;
  course_name: string;
  credit_hours: number;
  color?: string;
  grading_categories: DemoGradingCategory[];
  assignments: DemoAssignment[];
};

export type DemoProfile = {
  id: string;
  email: string;
  full_name: string;
  subscription_tier: "free" | "pro" | "premium";
  current_cumulative_gpa: number;
  total_credits_earned: number;
};

export const DEMO_PROFILE: DemoProfile = {
  id: "demo-user-123",
  email: "demo@pantherpartner.app",
  full_name: "Demo Student",
  subscription_tier: "pro",
  current_cumulative_gpa: 3.45,
  total_credits_earned: 42
};

export const DEMO_TERMS: DemoTerm[] = [
  {
    id: "term-1",
    term_name: "Summer 2026",
    start_date: "2026-06-01",
    end_date: "2026-08-15"
  }
];

function daysFromNow(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export const DEMO_COURSES: DemoCourse[] = [
  {
    id: "course-1",
    term_id: "term-1",
    course_code: "CHEM 201",
    course_name: "Organic Chemistry I",
    credit_hours: 4,
    color: "#d97757",
    grading_categories: [
      { id: "cat-1-1", category_name: "Exams", weight_percentage: 45 },
      { id: "cat-1-2", category_name: "Lab Reports", weight_percentage: 25 },
      { id: "cat-1-3", category_name: "Homework", weight_percentage: 20 },
      { id: "cat-1-4", category_name: "Participation", weight_percentage: 10 }
    ],
    assignments: [
      {
        id: "a-1-1",
        title: "Problem Set 3",
        due_date: daysFromNow(2),
        category_id: "cat-1-3",
        category_name: "Homework",
        points_possible: 25,
        points_earned: null,
        status: "pending"
      },
      {
        id: "a-1-2",
        title: "Midterm Exam",
        due_date: daysFromNow(8),
        category_id: "cat-1-1",
        category_name: "Exams",
        points_possible: 100,
        points_earned: null,
        status: "pending"
      },
      {
        id: "a-1-3",
        title: "Lab Report — Alkane Synthesis",
        due_date: daysFromNow(14),
        category_id: "cat-1-2",
        category_name: "Lab Reports",
        points_possible: 50,
        points_earned: null,
        status: "pending"
      },
      {
        id: "a-1-4",
        title: "Problem Set 2",
        due_date: daysFromNow(-7),
        category_id: "cat-1-3",
        category_name: "Homework",
        points_possible: 25,
        points_earned: 22,
        status: "graded"
      }
    ]
  },
  {
    id: "course-2",
    term_id: "term-1",
    course_code: "PSYCH 101",
    course_name: "Introduction to Psychology",
    credit_hours: 3,
    color: "#5b9c7a",
    grading_categories: [
      { id: "cat-2-1", category_name: "Exams", weight_percentage: 50 },
      { id: "cat-2-2", category_name: "Papers", weight_percentage: 30 },
      { id: "cat-2-3", category_name: "Quizzes", weight_percentage: 20 }
    ],
    assignments: [
      {
        id: "a-2-1",
        title: "Reading Quiz 4",
        due_date: daysFromNow(3),
        category_id: "cat-2-3",
        category_name: "Quizzes",
        points_possible: 20,
        points_earned: null,
        status: "pending"
      },
      {
        id: "a-2-2",
        title: "Reflection Paper",
        due_date: daysFromNow(9),
        category_id: "cat-2-2",
        category_name: "Papers",
        points_possible: 75,
        points_earned: null,
        status: "pending"
      }
    ]
  },
  {
    id: "course-3",
    term_id: "term-1",
    course_code: "ENGL 301",
    course_name: "American Literature",
    credit_hours: 3,
    color: "#7b6cae",
    grading_categories: [
      { id: "cat-3-1", category_name: "Essays", weight_percentage: 60 },
      { id: "cat-3-2", category_name: "Discussion", weight_percentage: 20 },
      { id: "cat-3-3", category_name: "Final Project", weight_percentage: 20 }
    ],
    assignments: [
      {
        id: "a-3-1",
        title: "Essay on Whitman",
        due_date: daysFromNow(7),
        category_id: "cat-3-1",
        category_name: "Essays",
        points_possible: 100,
        points_earned: null,
        status: "pending"
      },
      {
        id: "a-3-2",
        title: "Final Project Proposal",
        due_date: daysFromNow(18),
        category_id: "cat-3-3",
        category_name: "Final Project",
        points_possible: 50,
        points_earned: null,
        status: "pending"
      }
    ]
  },
  {
    id: "course-4",
    term_id: "term-1",
    course_code: "DATA 250",
    course_name: "Data Science Fundamentals",
    credit_hours: 2,
    color: "#5b86b8",
    grading_categories: [
      { id: "cat-4-1", category_name: "Projects", weight_percentage: 50 },
      { id: "cat-4-2", category_name: "Labs", weight_percentage: 30 },
      { id: "cat-4-3", category_name: "Final Exam", weight_percentage: 20 }
    ],
    assignments: [
      {
        id: "a-4-1",
        title: "Data Analysis Project",
        due_date: daysFromNow(10),
        category_id: "cat-4-1",
        category_name: "Projects",
        points_possible: 200,
        points_earned: null,
        status: "pending"
      }
    ]
  }
];

const STORAGE_KEY = "pantherpartner:uploaded-courses:v1";

export function getUploadedCourses(): DemoCourse[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DemoCourse[]) : [];
  } catch {
    return [];
  }
}

export function saveUploadedCourse(course: DemoCourse) {
  if (typeof window === "undefined") {
    return;
  }

  const existing = getUploadedCourses().filter((c) => c.id !== course.id);
  existing.unshift(course);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}

export function updateUploadedAssignment(
  courseId: string,
  assignmentId: string,
  patch: Partial<DemoAssignment>
) {
  if (typeof window === "undefined") {
    return;
  }

  const courses = getUploadedCourses();
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return;
  }

  course.assignments = course.assignments.map((assignment) =>
    assignment.id === assignmentId ? { ...assignment, ...patch } : assignment
  );

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
}

export function getAllCourses(): DemoCourse[] {
  const uploaded = getUploadedCourses();
  const uploadedIds = new Set(uploaded.map((c) => c.id));
  const seeded = DEMO_COURSES.filter((c) => !uploadedIds.has(c.id));
  return [...uploaded, ...seeded];
}

export function findCourse(id: string): DemoCourse | undefined {
  return getAllCourses().find((c) => c.id === id);
}

export function getAllAssignmentsWithCourse() {
  return getAllCourses().flatMap((course) =>
    course.assignments.map((assignment) => ({
      ...assignment,
      course_id: course.id,
      course_code: course.course_code,
      course_name: course.course_name
    }))
  );
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
