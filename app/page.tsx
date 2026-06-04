import Link from "next/link";
import { ArrowRight, BookOpen, BarChart3, Zap, CheckCircle, Clock, Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const features = [
  {
    icon: BookOpen,
    title: "Parse Syllabi Instantly",
    description: "Upload PDFs and get structured grading categories, assignments, and deadlines automatically extracted."
  },
  {
    icon: Clock,
    title: "Never Miss a Deadline",
    description: "One unified timeline of everything due across all your courses this semester."
  },
  {
    icon: BarChart3,
    title: "Visualize Your GPA Path",
    description: "Simulate assignment outcomes and see exactly how your grades and cumulative GPA shift in real time."
  }
];

const workflow = [
  {
    step: "01",
    title: "Upload Syllabi",
    description: "Drop course PDFs to automatically extract deadlines and grading breakdowns."
  },
  {
    step: "02",
    title: "Track Progress",
    description: "Watch grades update and see your current standing across all active courses."
  },
  {
    step: "03",
    title: "Simulate & Plan",
    description: "Model different scenarios to find the path back to your GPA target."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="text-lg font-bold tracking-tight">
            PantherPartner
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/dashboard">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-20 lg:py-32">
        <div className="text-center">
          <p className="mb-4 inline-block rounded-full bg-secondary px-4 py-1 text-xs font-semibold uppercase tracking-widest text-secondary-foreground">
            ✨ For college students
          </p>
          <h1 className="mb-6 text-5xl font-bold tracking-[-0.02em] text-balance md:text-6xl lg:text-7xl">
            Your semester,<br/>reduced to the next right move
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Upload syllabi. Track deadlines. Simulate grades. See your path back to the GPA that matters — all in one place.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/dashboard">
                Start Organizing Now <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Demo Card */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <Card className="bg-card/50 backdrop-blur border-primary/20">
          <CardContent className="p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                  Summer 2026
                </p>
                <h3 className="mb-6 text-3xl font-bold">3 Courses, 12 Credits</h3>
                
                <div className="space-y-3">
                  {[
                    { name: "CHEM 201", grade: "A-", weight: 85 },
                    { name: "PSYCH 101", grade: "B+", weight: 72 },
                    { name: "ENGLISH 301", grade: "A", weight: 91 }
                  ].map((course) => (
                    <div key={course.name} className="flex items-center justify-between rounded-lg border bg-background px-4 py-3">
                      <span className="font-medium">{course.name}</span>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-32 rounded-full bg-gradient-to-r from-green-500/20 to-blue-500/20">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-green-500 to-blue-500"
                            style={{ width: `${course.weight}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold">{course.grade}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                  Upcoming Deadlines
                </p>
                <div className="space-y-3">
                  {[
                    { title: "Midterm Exam", due: "in 3 days", urgent: true },
                    { title: "Lab Report", due: "in 5 days", urgent: false },
                    { title: "Final Project", due: "in 12 days", urgent: false }
                  ].map((item) => (
                    <div key={item.title} className="flex items-center gap-3 rounded-lg border bg-background px-4 py-3">
                      <CheckCircle className={`h-5 w-5 ${item.urgent ? "text-red-500" : "text-muted-foreground"}`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.due}</p>
                      </div>
                      {item.urgent && <span className="rounded-full bg-red-500/20 px-2 py-1 text-xs font-medium text-red-600">Soon</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight">Everything you need in one place</h2>
          <p className="text-lg text-muted-foreground">Focused tools for the semester ahead.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-primary/10 bg-card/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight">From syllabi to clarity in three steps</h2>
          <p className="text-lg text-muted-foreground">Simple workflow, powerful results.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {workflow.map((item, index) => (
            <div key={item.step}>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
              {index < workflow.length - 1 && (
                <div className="my-8 ml-6 h-12 border-l-2 border-primary/30" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-background p-12 text-center md:p-16">
          <Zap className="mx-auto mb-4 h-12 w-12 text-primary" />
          <h2 className="mb-4 text-4xl font-bold">Ready to organize your semester?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            No credit card needed. Start tracking deadlines and grades right now.
          </p>
          <Button asChild size="lg">
            <Link href="/dashboard">
              Open Dashboard <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background/50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div>
              <p className="font-bold">PantherPartner</p>
              <p className="text-sm text-muted-foreground">SyllabusOS for college students</p>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">About</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Docs</Link>
              <Link href="#" className="hover:text-foreground transition-colors">GitHub</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
