"use client";

import { useQuery } from "@tanstack/react-query";

import { JobCard } from "@/components/cards/job-card";
import { PageHeader } from "@/components/shared/page-header";
import { SectionBadge } from "@/components/shared/section-badge";
import { fetchUserDashboard } from "@/services/dashboard";

export default function SavedJobsPage() {
  const dashboardQuery = useQuery({
    queryKey: ["user-dashboard"],
    queryFn: fetchUserDashboard,
  });

  return (
    <div className="space-y-4">
      <PageHeader
        badge={<SectionBadge>Saved Jobs</SectionBadge>}
        title="Curated opportunities"
        description="Everything you bookmarked lives here so you can compare fit, urgency, and next action."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {dashboardQuery.data?.savedJobs.length ? (
          dashboardQuery.data.savedJobs.map((job) => <JobCard key={job._id} job={job} />)
        ) : (
          <div className="glass-panel rounded-[2rem] border border-border/60 p-6 shadow-glass">
            <p className="text-sm leading-6 text-muted-foreground">
              You have not saved any jobs yet. Once you bookmark roles from the jobs page, they will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
