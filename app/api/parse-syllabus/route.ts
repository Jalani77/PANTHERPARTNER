import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";

import { parsedSyllabusSchema } from "@/lib/ai/syllabus-schema";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "A PDF file is required." }, { status: 400 });
  }

  if (file.type !== "application/pdf") {
    return NextResponse.json({ error: "Only PDF syllabi are supported." }, { status: 400 });
  }

  const arrayBuffer = await file.arrayBuffer();
  const parser = new PDFParse({ data: new Uint8Array(arrayBuffer) });

  try {
    const result = await parser.getText();
    const syllabusText = result.text.slice(0, 80_000);

    if (syllabusText.trim().length < 200) {
      return NextResponse.json(
        { error: "The PDF did not contain enough extractable text." },
        { status: 422 }
      );
    }

    const { object } = await generateObject({
      model: openai("gpt-4o"),
      schema: parsedSyllabusSchema,
      system:
        "You extract structured college syllabus data. Return only facts present or strongly implied by the syllabus. Use ISO yyyy-mm-dd dates. If an assignment due date is missing, use null. Weights must be percentages that reflect the grading policy.",
      prompt: `Extract the course code, course name, credit hours, grading categories with weights, and assignments from this syllabus:\n\n${syllabusText}`
    });

    return NextResponse.json({ syllabus: object });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to parse syllabus.";
    return NextResponse.json({ error: message }, { status: 500 });
  } finally {
    await parser.destroy();
  }
}
