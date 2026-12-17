import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, BookOpen, CalendarClock, Check, MessageSquareText, UserCheck, Users } from "lucide-react";
import { Logo } from "@/components/app/common";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Enquiry management for coaching institutes",
      "Capture student enquiries, schedule follow-ups and track admissions in one place. Built for coaching institutes and training academies.",
    ),
  component: Landing,
});

const FEATURES = [
  { icon: MessageSquareText, title: "Every enquiry in one list", text: "Record name, phone, course, source and notes. Search, filter and sort in seconds." },
  { icon: CalendarClock, title: "Follow-ups that don't slip", text: "Schedule calls and visits, see what is due today and what is overdue." },
  { icon: UserCheck, title: "Clear ownership", text: "Assign each enquiry to a counsellor so nobody wonders who should call back." },
  { icon: BookOpen, title: "Courses and fees", text: "Keep your course list, duration and fees up to date for the whole team." },
  { icon: BarChart3, title: "Honest reports", text: "Conversion rate, sources and course demand, calculated from your own records." },
  { icon: Users, title: "Built for teams", text: "Admins, managers, counsellors and staff each get the view they need." },
];

const STAGES = [
  { name: "New", text: "Enquiry is recorded" },
  { name: "Contacted", text: "Counsellor speaks to the student" },
  { name: "Interested", text: "Follow-up is scheduled" },
  { name: "Converted", text: "Admission is confirmed" },
];

const TODAY = [
  "Dashboard with live totals from the demo records",
  "Add, edit, search, filter and sort enquiries",
  "Follow-up scheduling with overdue tracking",
  "Courses, staff, students, reports and settings",
];
const LATER = [
  "Secure accounts and a permanent database (Version 2)",
  "Automatic reminders and emails (Version 3)",
  "AI suggestions for priorities and replies (Version 4)",
  "Multi-branch, billing and production launch (Versions 5–6)",
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" aria-label="Smart Enquiry Management home"><Logo /></Link>
          <nav className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm"><Link to="/login">Log in</Link></Button>
            <Button asChild size="sm"><Link to="/register">Get started</Link></Button>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:py-24">
          <div>
            <p className="text-sm font-semibold text-primary">For coaching institutes and training academies</p>
            <h1 className="mt-4 text-4xl leading-tight font-bold text-foreground sm:text-5xl">
              Turn more student enquiries into admissions.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Smart Enquiry Management keeps every enquiry, follow-up and admission in one organised place, so
              your team always knows who to call next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/app/dashboard">Open the demo workspace <ArrowRight className="size-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline"><a href="#features">See what it does</a></Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              This is a Version 1 prototype. The demo uses sample data saved only in your browser.
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-card sm:p-8">
            <h2 className="text-sm font-semibold text-foreground">How an enquiry moves</h2>
            <ol className="mt-6 space-y-0">
              {STAGES.map((stage, i) => (
                <li key={stage.name} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < STAGES.length - 1 ? <span className="absolute top-8 left-4 h-full w-px -translate-x-1/2 bg-border" aria-hidden="true" /> : null}
                  <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{stage.name}</p>
                    <p className="text-sm text-muted-foreground">{stage.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className="border-y bg-card">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Everything your admissions desk needs</h2>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="size-5" aria-hidden="true" /></span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">What works today, and what comes next</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border bg-card p-6 shadow-card">
              <h3 className="text-sm font-semibold text-success">Working in this prototype</h3>
              <ul className="mt-4 space-y-3">
                {TODAY.map((t) => (
                  <li key={t} className="flex gap-3 text-sm text-foreground"><Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-dashed bg-card p-6">
              <h3 className="text-sm font-semibold text-muted-foreground">Planned, not built yet</h3>
              <ul className="mt-4 space-y-3">
                {LATER.map((t) => (
                  <li key={t} className="flex gap-3 text-sm text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground/50" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-navy text-navy-foreground">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Try it with sample data</h2>
              <p className="mt-2 text-sm text-navy-foreground/75">No sign-up needed. Explore every page and reset the demo any time.</p>
            </div>
            <Button asChild size="lg" variant="secondary"><Link to="/app/dashboard">Open the demo workspace</Link></Button>
          </div>
        </section>
      </main>

      <footer className="border-t bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:px-6">
          <p>Smart Enquiry Management · Version 1 prototype</p>
          <p>All people and numbers in the demo are sample data.</p>
        </div>
      </footer>
    </div>
  );
}
