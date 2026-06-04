import { NextResponse } from "next/server";

import type { ParsedSyllabusObject } from "@/lib/ai/syllabus-schema";

export const runtime = "nodejs";
export const maxDuration = 60;

const DEFAULT_CATEGORIES = [
  { category_name: "Exams", weight_percentage: 40 },
  { category_name: "Assignments", weight_percentage: 35 },
  { category_name: "Participation", weight_percentage: 25 }
];

function extractCourseCode(text: string): string | null {
  const match = text.match(/\b([A-Z]{2,5})\s?-?\s?(\d{3,4}[A-Z]?)\b/);
  return match ? `${match[1]} ${match[2]}` : null;
}

function extractCourseName(text: string, code: string | null): string | null {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (code) {
    const codeIndex = lines.findIndex((line) => line.includes(code));

    if (codeIndex !== -1) {
      for (let offset = 0; offset <= 2; offset++) {
        const candidate = lines[codeIndex + offset]?.replace(code, "").replace(/[:\-–|]/g, " ").trim();
        if (candidate && candidate.length > 4 && candidate.length < 80 && /[a-zA-Z]/.test(candidate)) {
          return candidate;
        }
      }
    }
  }

  const titleLine = lines.find(
    (line) => /syllabus|course/i.test(line) && line.length > 6 && line.length < 100
  );

  if (titleLine) {
    return titleLine.replace(/syllabus/i, "").replace(/[:\-–|]/g, " ").trim() || null;
  }

  return null;
}

function extractCredits(text: string): number {
  const match = text.match(/(\d+(?:\.\d+)?)\s*(?:credit|cr\.?|units?)/i);

  if (match) {
    const value = Number.parseFloat(match[1]);
    if (Number.isFinite(value) && value > 0 && value <= 6) {
      return value;
    }
  }

  return 3;
}

function extractCategories(text: string) {
  const categories: Array<{ category_name: string; weight_percentage: number }> = [];
  const seen = new Set<string>();

  const pattern = /([A-Z][A-Za-z\/ &]{2,40})\s*[:\-—–]?\s*(\d{1,3})\s?%/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    const name = match[1].trim().replace(/\s+/g, " ");
    const weight = Number.parseInt(match[2], 10);

    if (name.length < 3 || name.length > 40) continue;
    if (!Number.isFinite(weight) || weight <= 0 || weight > 100) continue;
    if (/grade|total|scale|range/i.test(name)) continue;

    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    categories.push({ category_name: name, weight_percentage: weight });

    if (categories.length >= 8) break;
  }

  const total = categories.reduce((sum, cat) => sum + cat.weight_percentage, 0);

  if (categories.length >= 2 && total >= 80 && total <= 110) {
    return categories;
  }

  return DEFAULT_CATEGORIES;
}

const MONTHS: Record<string, number> = {
  jan: 0, january: 0,
  feb: 1, february: 1,
  mar: 2, march: 2,
  apr: 3, april: 3,
  may: 4,
  jun: 5, june: 5,
  jul: 6, july: 6,
  aug: 7, august: 7,
  sep: 8, sept: 8, september: 8,
  oct: 9, october: 9,
  nov: 10, november: 10,
  dec: 11, december: 11
};

function parseDate(raw: string): string | null {
  const monthMatch = raw.match(
    /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+(\d{1,2})(?:,\s*(\d{4}))?/i
  );

  if (monthMatch) {
    const month = MONTHS[monthMatch[1].toLowerCase()];
    const day = Number.parseInt(monthMatch[2], 10);
    const year = monthMatch[3] ? Number.parseInt(monthMatch[3], 10) : new Date().getFullYear();

    if (Number.isFinite(month) && Number.isFinite(day)) {
      const date = new Date(Date.UTC(year, month, day));
      return date.toISOString().slice(0, 10);
    }
  }

  const numericMatch = raw.match(/\b(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?\b/);

  if (numericMatch) {
    const month = Number.parseInt(numericMatch[1], 10) - 1;
    const day = Number.parseInt(numericMatch[2], 10);
    let year = numericMatch[3] ? Number.parseInt(numericMatch[3], 10) : new Date().getFullYear();
    if (year < 100) year += 2000;

    if (month >= 0 && month <= 11 && day >= 1 && day <= 31) {
      const date = new Date(Date.UTC(year, month, day));
      return date.toISOString().slice(0, 10);
    }
  }

  return null;
}

function extractAssignments(text: string, categories: Array<{ category_name: string }>) {
  const assignments: Array<{
    title: string;
    due_date: string | null;
    category_name: string;
    points_possible: number;
  }> = [];

  const keywords = [
    { pattern: /\bmidterm( exam)?\b/i, category: "Exams", points: 100 },
    { pattern: /\bfinal( exam)?\b/i, category: "Exams", points: 100 },
    { pattern: /\bquiz \d+/i, category: "Quizzes", points: 20 },
    { pattern: /\blab(?:oratory)? report\b/i, category: "Lab Reports", points: 50 },
    { pattern: /\bproblem set \d*/i, category: "Homework", points: 25 },
    { pattern: /\bhomework \d*/i, category: "Homework", points: 25 },
    { pattern: /\bessay\b/i, category: "Essays", points: 100 },
    { pattern: /\bpaper\b/i, category: "Papers", points: 100 },
    { pattern: /\bproject\b/i, category: "Projects", points: 150 },
    { pattern: /\bpresentation\b/i, category: "Presentations", points: 50 }
  ];

  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const seen = new Set<string>();

  for (const line of lines) {
    for (const keyword of keywords) {
      const match = line.match(keyword.pattern);
      if (!match) continue;

      const title = match[0].replace(/\s+/g, " ").trim();
      const key = title.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);

      const due = parseDate(line);
      const categoryNames = categories.map((c) => c.category_name);
      const category =
        categoryNames.find((name) => name.toLowerCase() === keyword.category.toLowerCase()) ??
        categoryNames[0] ??
        keyword.category;

      assignments.push({
        title: title.charAt(0).toUpperCase() + title.slice(1),
        due_date: due,
        category_name: category,
        points_possible: keyword.points
      });

      if (assignments.length >= 15) break;
    }

    if (assignments.length >= 15) break;
  }

  return assignments;
}

function buildFallback(filename: string): ParsedSyllabusObject {
  const cleanedName = filename
    .replace(/\.pdf$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const code = extractCourseCode(cleanedName.toUpperCase()) ?? "NEW 101";

  return {
    course_code: code,
    course_name: cleanedName || "New Course",
    credit_hours: 3,
    grading_categories: DEFAULT_CATEGORIES,
    assignments: []
  };
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "A PDF file is required." }, { status: 400 });
  }

  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    return NextResponse.json({ error: "Only PDF syllabi are supported." }, { status: 400 });
  }

  let text = "";

  try {
    const { PDFParse } = await import("pdf-parse");
    const arrayBuffer = await file.arrayBuffer();
    const parser = new PDFParse({ data: new Uint8Array(arrayBuffer) });

    try {
      const result = await parser.getText();
      text = result.text ?? "";
    } finally {
      await parser.destroy();
    }
  } catch {
    return NextResponse.json({ syllabus: buildFallback(file.name) });
  }

  if (text.trim().length < 80) {
    return NextResponse.json({ syllabus: buildFallback(file.name) });
  }

  const code = extractCourseCode(text);
  const name = extractCourseName(text, code) ?? buildFallback(file.name).course_name;
  const credits = extractCredits(text);
  const categories = extractCategories(text);
  const assignments = extractAssignments(text, categories);

  const syllabus: ParsedSyllabusObject = {
    course_code: code ?? buildFallback(file.name).course_code,
    course_name: name,
    credit_hours: credits,
    grading_categories: categories,
    assignments
  };

  return NextResponse.json({ syllabus });
}
