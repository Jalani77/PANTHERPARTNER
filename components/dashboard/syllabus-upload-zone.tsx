"use client";

import { useRef, useState } from "react";
import { FileUp, Loader2 } from "lucide-react";

import { SyllabusConfirmationDialog } from "@/components/dashboard/syllabus-confirmation-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ParsedSyllabusObject } from "@/lib/ai/syllabus-schema";
import { createClient } from "@/lib/supabase/client";
import type { Term } from "@/lib/types";
import { cn } from "@/lib/utils";

type ParseResponse =
  | {
      syllabus: ParsedSyllabusObject;
    }
  | {
      error: string;
    };

function isSuccessResponse(response: ParseResponse): response is { syllabus: ParsedSyllabusObject } {
  return "syllabus" in response;
}

function safeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
}

export function SyllabusUploadZone({ terms }: { terms: Term[] }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [syllabus, setSyllabus] = useState<ParsedSyllabusObject | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  async function uploadToStorage(file: File) {
    const supabase = createClient();
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      return;
    }

    const path = `${user.id}/${Date.now()}-${safeFileName(file.name)}`;
    const { error: uploadError } = await supabase.storage.from("syllabi").upload(path, file, {
      cacheControl: "3600",
      upsert: false
    });

    if (uploadError) {
      setWarning("The syllabus was parsed, but the PDF could not be stored.");
    }
  }

  async function parseFile(file: File) {
    setError(null);
    setWarning(null);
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

      await uploadToStorage(file);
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

    if (!file) {
      return;
    }

    void parseFile(file);
  }

  return (
    <>
      <Card
        className={cn(
          "border-dashed transition-colors",
          isDragging && "border-foreground bg-secondary"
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
        <CardContent className="flex min-h-64 flex-col items-center justify-center p-6 text-center">
          {isParsing ? (
            <>
              <Loader2 className="mb-4 h-8 w-8 animate-spin text-muted-foreground" />
              <h3 className="text-lg font-semibold">Reading your syllabus</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Extracting text, identifying grading weights, and organizing assignments.
              </p>
              <div className="mt-6 w-full max-w-md space-y-3">
                <div className="h-4 rounded-full bg-muted" />
                <div className="h-4 w-5/6 rounded-full bg-muted" />
                <div className="h-4 w-2/3 rounded-full bg-muted" />
              </div>
            </>
          ) : (
            <>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border bg-card">
                <FileUp className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">Upload syllabus</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                Drop a PDF here and Pantherparnter will extract the course, grading weights, and
                deadlines for confirmation.
              </p>
              <input
                ref={inputRef}
                className="sr-only"
                type="file"
                accept="application/pdf"
                onChange={(event) => handleFiles(event.target.files)}
              />
              <Button className="mt-5" variant="outline" type="button" onClick={() => inputRef.current?.click()}>
                Choose PDF
              </Button>
              {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}
              {warning ? <p className="mt-4 text-sm text-muted-foreground">{warning}</p> : null}
            </>
          )}
        </CardContent>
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
