export type GradeScale = Record<string, number>;

export type GradeCategoryInput = {
  id: string;
  category_name: string;
  weight_percentage: number;
};

export type AssignmentGradeInput = {
  id: string;
  category_id: string;
  points_possible: number;
  points_earned: number | null;
};

export type CourseProjectionInput = {
  credit_hours: number;
  categories: GradeCategoryInput[];
  assignments: AssignmentGradeInput[];
  grading_scale: GradeScale;
};

export type CourseGradeResult = {
  percentage: number;
  letter: string;
  gradePoints: number;
};

export type GradeRangeResult = {
  currentGuaranteedPercentage: number;
  maximumPossiblePercentage: number;
};

const DEFAULT_GRADE_POINTS: Record<string, number> = {
  A: 4,
  "A-": 3.7,
  "B+": 3.3,
  B: 3,
  "B-": 2.7,
  "C+": 2.3,
  C: 2,
  "C-": 1.7,
  "D+": 1.3,
  D: 1,
  "D-": 0.7,
  F: 0
};

export const DEFAULT_GRADING_SCALE: GradeScale = {
  A: 93,
  "A-": 90,
  "B+": 87,
  B: 83,
  "B-": 80,
  "C+": 77,
  C: 73,
  "C-": 70,
  "D+": 67,
  D: 63,
  "D-": 60,
  F: 0
};

function clampPercentage(value: number) {
  return Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));
}

function roundToHundredth(value: number) {
  return Math.round(value * 100) / 100;
}

export function letterFromPercentage(percentage: number, gradingScale: GradeScale = DEFAULT_GRADING_SCALE) {
  const entries = Object.entries(gradingScale).sort((a, b) => b[1] - a[1]);
  const normalized = clampPercentage(percentage);

  return entries.find(([, cutoff]) => normalized >= cutoff)?.[0] ?? "F";
}

export function gradePointsFromLetter(letter: string) {
  return DEFAULT_GRADE_POINTS[letter] ?? 0;
}

export function calculateWeightedCoursePercentage(
  categories: GradeCategoryInput[],
  assignments: AssignmentGradeInput[]
) {
  if (categories.length === 0) {
    return 0;
  }

  const weighted = categories.reduce((total, category) => {
    const categoryAssignments = assignments.filter(
      (assignment) => assignment.category_id === category.id && assignment.points_earned !== null
    );
    const possible = categoryAssignments.reduce(
      (sum, assignment) => sum + assignment.points_possible,
      0
    );
    const earned = categoryAssignments.reduce(
      (sum, assignment) => sum + (assignment.points_earned ?? 0),
      0
    );
    const categoryScore = possible > 0 ? earned / possible : 0;

    return total + categoryScore * category.weight_percentage;
  }, 0);

  return roundToHundredth(clampPercentage(weighted));
}

export function calculateCourseGrade(input: CourseProjectionInput): CourseGradeResult {
  const percentage = calculateWeightedCoursePercentage(input.categories, input.assignments);
  const letter = letterFromPercentage(percentage, input.grading_scale);

  return {
    percentage,
    letter,
    gradePoints: gradePointsFromLetter(letter)
  };
}

export function calculateGradeRange(
  categories: GradeCategoryInput[],
  assignments: AssignmentGradeInput[]
): GradeRangeResult {
  const guaranteedAssignments = assignments.map((assignment) => ({
    ...assignment,
    points_earned: assignment.points_earned ?? 0
  }));
  const maximumAssignments = assignments.map((assignment) => ({
    ...assignment,
    points_earned: assignment.points_earned ?? assignment.points_possible
  }));

  return {
    currentGuaranteedPercentage: calculateWeightedCoursePercentage(categories, guaranteedAssignments),
    maximumPossiblePercentage: calculateWeightedCoursePercentage(categories, maximumAssignments)
  };
}

export function calculateProjectedCumulativeGpa(params: {
  priorGpa: number;
  priorCredits: number;
  currentCourses: Array<{
    credit_hours: number;
    gradePoints: number;
  }>;
}) {
  const currentCredits = params.currentCourses.reduce((sum, course) => sum + course.credit_hours, 0);
  const priorQualityPoints = params.priorGpa * params.priorCredits;
  const currentQualityPoints = params.currentCourses.reduce(
    (sum, course) => sum + course.gradePoints * course.credit_hours,
    0
  );
  const totalCredits = params.priorCredits + currentCredits;

  if (totalCredits <= 0) {
    return 0;
  }

  return roundToHundredth((priorQualityPoints + currentQualityPoints) / totalCredits);
}
