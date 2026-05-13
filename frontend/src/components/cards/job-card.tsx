import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Clock3, MapPin, Sparkles } from "lucide-react";

import { GlassCard } from "@/components/cards/glass-card";
import { cn } from "@/lib/utils";
import type { Job } from "@/types/job";

function formatSalary(
  salary: Job["salary"],
) {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: salary.currency || "USD",
    maximumFractionDigits: 0,
  });

  return `${formatter.format(salary.min)} - ${formatter.format(salary.max)} / ${salary.period}`;
}

function formatDeadline(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function JobCard({ job }: { job: Job }) {
  return (
    <GlassCard className="flex h-full flex-col justify-between gap-6 rounded-[2rem] border-white/15 bg-white/60 p-6 dark:bg-slate-950/50">
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                {job.category}
              </span>
              {job.featured ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  <Sparkles className="size-3" />
                  Featured
                </span>
              ) : null}
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                {job.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{job.company}</p>
            </div>
          </div>

          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <BriefcaseBusiness className="size-5" />
          </div>
        </div>

        <p className="text-sm leading-7 text-muted-foreground">
          {job.shortDescription}
        </p>

        <div className="grid gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-secondary" />
            <span>
              {job.location} • {job.workplaceType}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock3 className="size-4 text-secondary" />
            <span>
              {job.employmentType} • Deadline {formatDeadline(job.applicationDeadline)}
            </span>
          </div>
        </div>

        <div className="rounded-[1.4rem] border border-border/70 bg-background/70 px-4 py-3 dark:bg-slate-900/70">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Salary Range
          </p>
          <p className="mt-2 text-base font-semibold text-foreground">
            {formatSalary(job.salary)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {job.skillsRequired.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className={cn(
                "rounded-full border border-border/70 px-3 py-1 text-xs font-medium text-muted-foreground",
              )}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-5">
        <div className="text-sm text-muted-foreground">
          {job.views} views • {job.applicantsCount} applicants
        </div>
        <Link
          href={`/jobs/${job.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors duration-200 hover:text-secondary"
        >
          View details
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </GlassCard>
  );
}
