import type { HydratedDocument, Types } from "mongoose";

export type ApplicationStatus =
  | "pending"
  | "reviewing"
  | "shortlisted"
  | "interview"
  | "accepted"
  | "rejected";

export interface IApplication {
  userId: Types.ObjectId;
  jobId: Types.ObjectId;
  resumeUrl: string;
  coverLetter: string;
  applicationStatus: ApplicationStatus;
  interviewDate?: Date | null;
  feedback?: string;
}

export interface ApplicationsQuery {
  status?: ApplicationStatus;
  search?: string;
  page?: number;
  limit?: number;
}

export type ApplicationDocument = HydratedDocument<IApplication>;
