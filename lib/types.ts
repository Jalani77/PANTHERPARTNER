import type { AssignmentStatus, Database, Json, SubscriptionTier } from "@/lib/database.types";

export type UserProfile = Database["public"]["Tables"]["users"]["Row"];
export type Term = Database["public"]["Tables"]["terms"]["Row"];
export type Course = Database["public"]["Tables"]["courses"]["Row"];
export type GradingCategory = Database["public"]["Tables"]["grading_categories"]["Row"];
export type Assignment = Database["public"]["Tables"]["assignments"]["Row"];

export type { AssignmentStatus, Json, SubscriptionTier };

export type CourseWithTerm = Course & {
  terms: Pick<Term, "id" | "term_name" | "start_date" | "end_date"> | null;
};

export type AssignmentWithCourse = Assignment & {
  courses: Pick<Course, "id" | "course_code" | "course_name"> | null;
};

export type CourseDetail = Course & {
  grading_categories: GradingCategory[];
  assignments: Assignment[];
};

export type ParsedSyllabus = {
  course_code: string;
  course_name: string;
  credit_hours: number;
  grading_categories: Array<{
    category_name: string;
    weight_percentage: number;
  }>;
  assignments: Array<{
    title: string;
    due_date: string | null;
    category_name: string;
    points_possible: number;
  }>;
};
