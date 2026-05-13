"use client";

import { useQuery } from "@tanstack/react-query";

import { GlassCard } from "@/components/cards/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { SectionBadge } from "@/components/shared/section-badge";
import { fetchAdminJobs } from "@/services/dashboard";

export default function AdminJobsPage() {
  const jobsQuery = useQuery({
    queryKey: ["admin-jobs"],
    queryFn: fetchAdminJobs,
  });

  return (
    <div className="space-y-4">
      <PageHeader
        badge={<SectionBadge>Manage Jobs</SectionBadge>}
        title="Job pipeline control"
        description="Review draft and published jobs in one place without disturbing the public jobs experience built earlier."
      />
      <div className="grid gap-4">
        {jobsQuery.data?.jobs.map((job) => (
          <GlassCard key={job._id} className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-foreground">{job.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {job.company} • {job.location}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {job.status}
                </span>
                {job.featured ? (
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Featured
                  </span>
                ) : null}
              </div>
            </div>
            <p className="text-sm leading-6 text-muted-foreground">{job.shortDescription}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
