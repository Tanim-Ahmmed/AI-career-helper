"use client";

import { useQuery } from "@tanstack/react-query";

import { AnalyticsChartCard } from "@/components/dashboard/analytics-chart-card";
import {
  DashboardBarAnalyticsChart,
  DashboardDonutAnalyticsChart,
} from "@/components/dashboard/dashboard-charts";
import { GlassCard } from "@/components/cards/glass-card";
import { PageHeader } from "@/components/shared/page-header";
import { SectionBadge } from "@/components/shared/section-badge";
import { fetchAdminApplications, fetchAdminJobs } from "@/services/dashboard";
import {
  buildApplicationStatusAnalytics,
  buildUserProgressAnalytics,
} from "@/utils/dashboard-analytics";

export default function AdminReportsPage() {
  const applicationsQuery = useQuery({
    queryKey: ["admin-applications"],
    queryFn: fetchAdminApplications,
  });
  const jobsQuery = useQuery({
    queryKey: ["admin-jobs"],
    queryFn: fetchAdminJobs,
  });
  const applicationStatusData = buildApplicationStatusAnalytics(
    applicationsQuery.data?.applications ?? [],
  );
  const roleDemandData = buildUserProgressAnalytics(
    {
      stats: {
        savedJobs: 0,
        appliedJobs: 0,
        aiUsageCount: 0,
        profileCompletion: 0,
      },
      profile: {
        id: "",
        name: "",
        username: "",
        email: "",
        role: "user",
        aiUsageCount: 0,
      },
      recentApplications: [],
      savedJobs: jobsQuery.data?.jobs ?? [],
      recommendedJobs: [],
    },
    [],
  ).opportunityCategories;

  return (
    <div className="space-y-4">
      <PageHeader
        badge={<SectionBadge>Reports</SectionBadge>}
        title="Operational reports"
        description="Operational reporting now includes responsive chart views tied to live application and job data."
      />

      <div className="grid gap-4 xl:grid-cols-2">
        <AnalyticsChartCard
          title="Application status report"
          description="A distribution view of current application outcomes."
        >
          <DashboardDonutAnalyticsChart data={applicationStatusData} />
        </AnalyticsChartCard>
        <AnalyticsChartCard
          title="Hiring demand by category"
          description="A quick read on the strongest role categories in the active jobs pool."
        >
          <DashboardBarAnalyticsChart
            data={roleDemandData}
            bars={[{ key: "value", label: "Open Roles", color: "hsl(239 84% 67%)" }]}
          />
        </AnalyticsChartCard>
      </div>

      <div className="grid gap-4">
        {applicationsQuery.data?.applications.length ? (
          applicationsQuery.data.applications.map((application) => {
            const job = typeof application.jobId === "string" ? null : application.jobId;
            const user = typeof application.userId === "string" ? null : application.userId;

            return (
              <GlassCard key={application._id} className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-foreground">
                      {job?.title ?? "Role unavailable"}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {user?.name ?? "Unknown applicant"} • {job?.company ?? "Unknown company"}
                    </p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {application.applicationStatus}
                  </span>
                </div>
              </GlassCard>
            );
          })
        ) : (
          <GlassCard>
            <p className="text-sm leading-6 text-muted-foreground">
              No application records exist yet. This reports view is ready as soon as workflows start generating records.
            </p>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
