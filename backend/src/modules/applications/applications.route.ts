import { Router } from "express";

import { protect, restrictTo } from "../../middleware/auth";
import { validateRequest } from "../../middleware/validate-request";
import { applicationsController } from "./applications.controller";
import { applicationsQuerySchema } from "./applications.validation";

export const applicationRoutes = Router();

applicationRoutes.get("/status", applicationsController.getStatus);
applicationRoutes.get("/me", protect, applicationsController.getMyApplications);
applicationRoutes.get(
  "/admin",
  protect,
  restrictTo("admin"),
  validateRequest(applicationsQuerySchema),
  applicationsController.getAdminApplications,
);
