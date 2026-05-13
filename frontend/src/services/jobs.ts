import { api } from "@/services/api";
import type {
  JobDetailsResponse,
  JobsQueryParams,
  JobsResponse,
} from "@/types/job";

export async function fetchJobs(params: JobsQueryParams) {
  const { data } = await api.get<{
    success: boolean;
    message: string;
    data: JobsResponse;
  }>("/jobs", {
    params,
  });

  return data.data;
}

export async function fetchJobBySlug(slug: string) {
  const { data } = await api.get<{
    success: boolean;
    message: string;
    data: JobDetailsResponse;
  }>(`/jobs/${slug}`);

  return data.data;
}
