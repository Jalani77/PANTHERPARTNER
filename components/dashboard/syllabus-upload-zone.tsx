"use client";

import { useRef, useState } from "react";
import { FileUp, Loader2, Sparkles } from "lucide-react";

import { SyllabusConfirmationDialog } from "@/components/dashboard/syllabus-confirmation-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { ParsedSyllabusObject } from "@/lib/ai/syllabus-schema";
import type { DemoTerm } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

type ParseResponse =
  | { syllabus: ParsedSyllabusObject }
  | { error: string };

function isSuccessResponse(response: ParseResponse): response is { syllabus: ParsedSyllabusObject } {
  return "syllabus" in response;
}

export function SyllabusUploadZone({ terms }: { terms: DemoTerm[] }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [syllabus, setSyllabus] = useState<ParsedSyllabusObject | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  async function parseFile(file: File) {
    setError(null);
    setFileName(file.name);
    setIsParsing(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/parse-syllabus", {
        method: "POST",
        body: formData
      });
      const body = (await response.json()) as ParseResponse;

      if (!response.ok || !isSuccessResponse(body)) {
        setError(isSuccessResponse(body) ? "Unable to parse syllabus." : body.error);
        return;
      }

      setSyllabus(body.syllabus);
      setDialogOpen(true);
    } catch (parseError) {
      setError(parseError instanceof Error ? parseError.message : "Unable to parse syllabus.");
    } finally {
      setIsParsing(false);
    }
  }

  function handleFiles(files: FileList | null) {
    const file = files?.item(0);
    if (!file) return;
    void parseFile(file);
  }

  return (
    <>
      <Card
        className={cn(
          "relative overflow-hidden border-2 border-dashed transition-all duration-200",
          isDragging
            ? "border-foreground bg-foreground/[0.03] scale-[1.005]"
            : "border-border hover:border-foreground/40 hover:bg-foreground/[0.015]"
        )}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          handleFiles(event.dataTransfer.files);
        }}
      >
        <div className="absolute right-5 top-5">
          <span className="rounded-full border border-foreground/15 bg-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Fig 03
          </span>
        </div>

        <div className="flex min-h-72 flex-col items-center justify-center p-8 text-center">
          {isParsing ? (
            <>
              <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-foreground text-background">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight">
                Reading your <span className="italic font-serif">syllabus</span>
              </h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                {fileName ? `Extracting structure from ${fileName}` : "Extracting structure"} — grading weights,
                deadlines, and assignments.
              </p>
              <div className="mt-6 w-full max-w-md space-y-2">
                <div className="h-2 animate-pulse rounded-full bg-muted" />
                <div className="h-2 w-5/6 animate-pulse rounded-full bg-muted" />
                <div className="h-2 w-2/3 animate-pulse rounded-full bg-muted" />
              </div>
            </>
          ) : (
            <>
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border bg-card shadow-sm">
                <FileUp className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight">
                Drop a syllabus,{" "}
                <span className="italic font-serif">get the semester</span>
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                Drop a PDF here and PantherPartner will extract the course, grading weights,
                and deadlines. Review before saving.
              </p>
              <input
                ref={inputRef}
                className="sr-only"
                type="file"
                accept="application/pdf"
                onChange={(event) => handleFiles(event.target.files)}
              />
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
                <Button type="button" onClick={() => inputRef.current?.click()}>
                  <Sparkles className="h-4 w-4" />
                  Choose PDF
                </Button>
                <span className="text-xs text-muted-foreground">or drag & drop</span>
              </div>
              {error ? (
                <p className="mt-5 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              ) : null}
            </>
          )}
        </div>
      </Card>
      <SyllabusConfirmationDialog
        syllabus={syllabus}
        terms={terms}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  );
}
