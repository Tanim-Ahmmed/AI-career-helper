import type { FilterQuery } from "mongoose";

import { applicationsModel } from "./applications.model";
import type { ApplicationsQuery, IApplication } from "./applications.interface";

function buildApplicationsFilter(query: ApplicationsQuery): FilterQuery<IApplication> {
  const filter: FilterQuery<IApplication> = {};

  if (query.status) {
    filter.applicationStatus = query.status;
  }

  return filter;
}

async function getUserApplications(userId: string) {
  return applicationsModel
    .find({ userId })
    .populate("jobId", "title slug company location workplaceType employmentType status")
    .sort({ updatedAt: -1 });
}

async function getAdminApplications(query: ApplicationsQuery) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 12;
  const skip = (page - 1) * limit;
  const filter = buildApplicationsFilter(query);

  const [applications, total] = await Promise.all([
    applicationsModel
      .find(filter)
      .populate("userId", "name email profession role")
      .populate("jobId", "title company status")
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit),
    applicationsModel.countDocuments(filter),
  ]);

  const filteredApplications = query.search
    ? applications.filter((application) => {
        const user = application.userId as unknown as {
          name?: string;
          email?: string;
        };
        const job = application.jobId as unknown as {
          title?: string;
          company?: string;
        };
        const searchValue = query.search?.toLowerCase() ?? "";

        return [user.name, user.email, job.title, job.company].some((value) =>
          value?.toLowerCase().includes(searchValue),
        );
      })
    : applications;

  return {
    applications: filteredApplications,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
}

export const applicationService = {
  async getStatus() {
    return {
      module: "applications",
      ready: true,
      totalApplications: await applicationsModel.countDocuments(),
      statuses: ["pending", "reviewing", "shortlisted", "interview", "accepted", "rejected"],
    };
  },
  getUserApplications,
  getAdminApplications,
};
