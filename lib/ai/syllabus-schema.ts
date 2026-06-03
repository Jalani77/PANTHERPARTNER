import { z } from "zod";

export const parsedSyllabusSchema = z.object({
  course_code: z.string().min(1),
  course_name: z.string().min(1),
  credit_hours: z.number().positive(),
  grading_categories: z
    .array(
      z.object({
        category_name: z.string().min(1),
        weight_percentage: z.number().min(0).max(100)
      })
    )
    .min(1),
  assignments: z.array(
    z.object({
      title: z.string().min(1),
      due_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .nullable(),
      category_name: z.string().min(1),
      points_possible: z.number().min(0)
    })
  )
});

export type ParsedSyllabusObject = z.infer<typeof parsedSyllabusSchema>;
