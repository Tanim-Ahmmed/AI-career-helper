# instructions.md

# AI Career Helper SaaS Platform — Master Development Instructions

## Project Vision

Build a modern, production-quality AI-powered SaaS web application named:

# "AI Career Helper"

This project must look and behave like a real startup product, not a student assignment.

The application should combine:

- AI tools
- Career growth system
- Job platform
- Resume intelligence
- Modern SaaS UI/UX
- Full stack architecture
- Premium animation system

The final product must feel comparable to:
- LinkedIn
- Teal
- Resume.io
- Simplify.jobs
- Linear
- Vercel
- Framer

---

# IMPORTANT DEVELOPMENT RULES

## CRITICAL WORKFLOW RULES

You MUST follow these rules strictly:

1. Never generate the entire project at once.
2. Build the project incrementally.
3. Complete ONE numbered step at a time.
4. After completing a step:
   - STOP
   - Wait for testing
   - Wait for approval
5. Do not continue automatically.
6. Each step must be production-ready.
7. Never break existing functionality.
8. Preserve clean architecture.
9. Maintain strict UI consistency.
10. Never use placeholder lorem ipsum content.
11. Every implementation must be responsive.
12. Every component must support dark mode.
13. Avoid unnecessary complexity.
14. Code must be scalable and maintainable.
15. Use reusable components whenever possible.
16. Do not create duplicate UI logic.
17. All animations must remain smooth and optimized.
18. Avoid hydration errors in Next.js.
19. Avoid horizontal overflow in any screen size.
20. Maintain accessibility and semantic HTML.

---

# PROJECT TECH STACK

## Frontend

- Next.js App Router
- TypeScript
- Tailwind CSS
- ShadCN UI
- TanStack Query
- Axios
- React Hook Form
- Zod
- Zustand
- Framer Motion
- GSAP
- Lenis

---

## Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT Authentication
- Cloudinary

---

# AI PROVIDER

Use:
- Gemini API

AI Features:
1. Resume Analyzer
2. Cover Letter Generator
3. AI Interview Assistant

---

# GLOBAL UI RULES

## Color System

Maximum 3 primary colors.

### Use:

Primary:
#6366F1

Secondary:
#06B6D4

Accent:
#10B981

Neutral:
Slate/Zinc

---

# Design Style

Use:
- Glassmorphism
- Soft gradients
- Smooth animations
- Premium hover effects
- Minimal SaaS aesthetics
- Consistent spacing
- Modern typography

---

# REQUIRED VISUAL EFFECTS

## Must Use

- Glass navbar
- Backdrop blur
- Smooth scrolling using Lenis
- Framer Motion transitions
- GSAP scroll animations
- 3D hero section
- Gradient glow effects
- Floating UI effects

---

# RESPONSIVE RULES

The entire application must be:
- mobile responsive
- tablet responsive
- desktop responsive

No horizontal scrolling allowed.

Use:
- overflow-x-hidden
- responsive containers
- consistent spacing system

---

# ANIMATION RULES

## Lenis

Use for:
- smooth scrolling

---

## Framer Motion

Use for:
- fade animations
- reveal animations
- page transitions
- hover interactions

---

## GSAP

Use for:
- hero animation
- advanced scroll effects
- parallax
- timeline effects
- text animations

---

# REUSABLE COMPONENT SYSTEM

All repeated UI must become reusable components.

## Shared Components

Create reusable:
- SectionTitle
- SectionSubtitle
- SectionBadge
- Container
- GlassCard
- PrimaryButton
- GradientButton
- SkeletonCard
- EmptyState
- PageHeader
- DashboardCard

---

# TYPOGRAPHY

Use:
- Inter
OR
- Geist

Typography must feel premium and clean.

---

# FRONTEND FOLDER STRUCTURE

Use this exact architecture:

src/
│
├── app/
│   ├── (public)/
│   ├── (dashboard)/
│   ├── api/
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── shared/
│   ├── cards/
│   ├── forms/
│   ├── sections/
│   ├── dashboard/
│   └── animations/
│
├── hooks/
├── services/
├── providers/
├── store/
├── lib/
├── schemas/
├── constants/
├── types/
├── utils/
└── styles/

---

# BACKEND ARCHITECTURE

Use modular MVC pattern.

## Backend Structure

src/
│
├── config/
├── modules/
│   ├── auth/
│   ├── users/
│   ├── jobs/
│   ├── ai/
│   ├── applications/
│   └── blogs/
│
├── middleware/
├── utils/
├── interfaces/
├── routes/
├── app.ts
└── server.ts

---

# MODULE STRUCTURE

Each module must contain:

- controller
- service
- model
- route
- validation
- interface

Example:

jobs/
├── jobs.controller.ts
├── jobs.service.ts
├── jobs.model.ts
├── jobs.route.ts
├── jobs.validation.ts
└── jobs.interface.ts

---

# AUTHENTICATION RULES

Use backend JWT authentication only.

Do NOT use:
- Firebase Auth
- Social login
- Email verification

These may be implemented later.

---

# AUTH FEATURES

Implement:
- Register
- Login
- Protected routes
- Role-based authorization
- Admin/User roles
- Logout

Use:
- bcrypt
- jwt

---

# FILE UPLOAD SYSTEM

Use Cloudinary for:
- avatars
- company logos
- job banners
- resumes
- blog images

---

# ENVIRONMENT VARIABLES

Backend:

PORT=
NODE_ENV=
CLIENT_URL=
MONGODB_URI=
ACCESS_TOKEN_SECRET=
ACCESS_TOKEN_EXPIRES_IN=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
GEMINI_API_KEY=

Frontend:

NEXT_PUBLIC_API_URL=

---

# DATABASE COLLECTIONS

Use professional data models.

Collections:
- users
- jobs
- applications
- blogs
- ai_history
- reviews
- companies

---

# JOB MODEL REQUIREMENTS

Each job must contain:

- title
- slug
- company
- companyLogo
- companyWebsite
- employmentType
- workplaceType
- category
- experienceLevel
- salary
- location
- skillsRequired
- responsibilities
- requirements
- benefits
- shortDescription
- description
- tags
- applicantsCount
- featured
- status
- views
- applicationDeadline
- createdAt
- updatedAt

---

# USER MODEL REQUIREMENTS

Each user must contain:

- name
- username
- email
- password
- avatar
- bio
- profession
- skills
- experienceLevel
- resumeUrl
- socialLinks
- role
- savedJobs
- appliedJobs
- aiUsageCount

---

# APPLICATION MODEL REQUIREMENTS

Must contain:

- userId
- jobId
- resumeUrl
- coverLetter
- applicationStatus
- interviewDate
- feedback

---

# PUBLIC PAGES

Create these public pages:

1. Home
2. Jobs
3. Job Details
4. Companies
5. Blogs
6. About
7. Contact
8. Privacy Policy
9. Login
10. Register

---

# HOME PAGE STRUCTURE

Must contain:

1. Hero Section
2. Trusted Companies
3. Featured Jobs
4. AI Features
5. Statistics
6. Resume Analyzer Preview
7. Testimonials
8. Blogs
9. FAQ
10. Newsletter CTA

Minimum:
8 sections required.

---

# HERO SECTION RULES

Hero must:
- occupy 60–70vh
- contain 3D visuals
- contain animated text
- contain CTA buttons
- contain interactive motion
- clearly guide users downward

---

# NAVBAR RULES

Navbar must:
- be fixed
- be glassmorphism
- support dark mode
- have animated mobile menu
- contain dropdown menu
- contain profile dropdown after login

Logged out routes:
- Home
- Jobs
- Companies
- Blogs
- About
- Login

Logged in routes:
- Dashboard
- Applications
- Saved Jobs
- AI Tools
- Profile
- Logout

---

# JOB LISTING PAGE RULES

Must include:
- debounced search
- filters
- sorting
- pagination
- skeleton loading
- responsive grid

Desktop:
4 cards per row.

---

# JOB DETAILS PAGE RULES

Must contain:
- multiple images
- company information
- description
- requirements
- responsibilities
- benefits
- related jobs
- application button

---

# DASHBOARD RULES

## User Dashboard

Pages:
- Overview
- Applications
- Saved Jobs
- Resume Analyzer
- Cover Letters
- AI History
- Profile Settings

---

## Admin Dashboard

Pages:
- Analytics
- Manage Jobs
- Manage Users
- Manage Blogs
- Reports
- Settings

---

# CHART RULES

Use:
- Recharts

Charts must display:
- real database data
- dynamic statistics
- responsive layouts

---

# AI FEATURES

## Feature 1 — Resume Analyzer

Analyze:
- ATS score
- missing skills
- formatting
- grammar
- keyword optimization

---

## Feature 2 — Cover Letter Generator

Generate professional cover letters based on:
- skills
- experience
- job title

---

## Feature 3 — AI Interview Assistant

Generate:
- technical questions
- HR questions
- behavioral questions

---

# PERFORMANCE RULES

Must implement:
- lazy loading
- code splitting
- optimized images
- suspense boundaries
- loading skeletons
- query caching
- debounced input

---

# SECURITY RULES

Use:
- bcrypt
- helmet
- cors
- express-rate-limit
- environment variables
- protected API routes

---

# DEVELOPMENT FLOW

VERY IMPORTANT:

Build the project in this exact order.

After each step:
- STOP
- Wait for testing
- Wait for approval

Never continue automatically.

---

# IMPLEMENTATION ROADMAP

## STEP 1
Initialize:
- frontend
- backend
- TypeScript
- Tailwind
- ShadCN
- ESLint
- Prettier
- folder structure

STOP AFTER COMPLETION.

---

## STEP 2
Setup:
- global styles
- color system
- typography
- dark mode
- Lenis smooth scrolling

STOP AFTER COMPLETION.

---

## STEP 3
Create reusable shared components:
- buttons
- section titles
- cards
- containers
- loaders

STOP AFTER COMPLETION.

---

## STEP 4
Build responsive glassmorphism navbar:
- desktop
- mobile
- dropdown
- animations

STOP AFTER COMPLETION.

---

## STEP 5
Build premium animated hero section:
- GSAP
- Framer Motion
- 3D visuals
- CTA

STOP AFTER COMPLETION.

---

## STEP 6
Build remaining homepage sections.

STOP AFTER COMPLETION.

---

## STEP 7
Setup backend Express server:
- MongoDB
- middleware
- MVC structure

STOP AFTER COMPLETION.

---

## STEP 8
Implement authentication system:
- register
- login
- JWT
- role-based auth

STOP AFTER COMPLETION.

---

## STEP 9
Implement jobs module:
- CRUD
- filters
- search
- pagination

STOP AFTER COMPLETION.

---

## STEP 10
Build jobs explore page.

STOP AFTER COMPLETION.

---

## STEP 11
Build job details page.

STOP AFTER COMPLETION.

---

## STEP 12
Implement Cloudinary upload system.

STOP AFTER COMPLETION.

---

## STEP 13
Implement dashboard layouts.


---

## STEP 14
Implement user dashboard pages.


---

## STEP 15
Implement admin dashboard pages.

STOP AFTER COMPLETION.

---

## STEP 16
Implement charts and analytics.

STOP AFTER COMPLETION.

---

## STEP 17
Integrate Gemini AI backend.

STOP AFTER COMPLETION.

---

## STEP 18
Implement Resume Analyzer AI feature.

STOP AFTER COMPLETION.

---

## STEP 19
Implement Cover Letter Generator.

STOP AFTER COMPLETION.

---

## STEP 20
Implement AI Interview Assistant.

STOP AFTER COMPLETION.

---

## STEP 21
Add loading states, skeleton transitions, and UI polish.


## STEP 22
Final responsiveness optimization.

STOP AFTER COMPLETION.

---

## STEP 23
Implement missing public pages and critical navigation fixes.

Requirements:

Create fully designed and responsive public pages:
- Companies
- About
- Contact
- Privacy Policy

Rules:
- No placeholder content
- Maintain existing SaaS design system
- Use reusable section components
- Maintain glassmorphism UI consistency
- Support dark mode
- Fully responsive
- Add proper hero/banner section for each page
- Add meaningful CTA sections
- Add animations using Framer Motion where appropriate
- Add proper metadata and page structure

Navigation Fixes:
- Add clear "Back to Home" navigation/action inside dashboard layout
- Ensure dashboard users can navigate to public pages easily
- Improve navbar route consistency across authenticated and unauthenticated states

Dropdown Fixes:
- Fix resource dropdown hover behavior
- Fix authenticated profile dropdown interaction
- Dropdown menus must remain interactive and clickable
- Prevent dropdown from disappearing while moving cursor to menu content
- Ensure mobile dropdown behavior is smooth and accessible
- Improve dropdown animation polish

After completion:
- test all routes
- verify no 404 pages remain from navbar links
- verify dropdown usability on desktop and mobile
- stop completely
- wait for approval

STOP AFTER COMPLETION.

---

## STEP 24
Implement complete frontend-backend CRUD integration and real application workflows.

Requirements:

First fully analyze the current backend implementation before modifying frontend flows.

Verify backend functionality for:
- create job
- update job
- delete job
- get single job
- get all jobs
- apply to job
- save/bookmark job
- user applications
- admin job management

If backend endpoints are missing or incomplete:
- implement/fix them first
- ensure proper validation
- ensure authorization works correctly
- ensure role-based permissions work properly

Frontend Integration Requirements:

Admin Features:
- fully functional create job form
- update/edit job flow
- delete confirmation modal
- optimistic UI updates where appropriate
- loading states for mutations
- success/error toast notifications
- proper form validation

User Features:
- apply to job workflow
- save/bookmark jobs
- view applied jobs
- application submission feedback
- duplicate application prevention
- proper authentication checks before applying

Toast & Feedback System:
- show success toast after:
  - job created
  - job updated
  - job deleted
  - application submitted
  - job saved
  - login/register success
- show proper error toast for API failures
- ensure all async actions have user feedback

Data Synchronization:
- use TanStack Query invalidation properly
- refetch relevant data after mutations
- ensure UI updates instantly after actions
- remove stale UI states

UX Requirements:
- professional confirmation dialogs
- disabled button states during loading
- skeleton states during fetching
- empty states for no jobs/applications
- responsive modals/forms
- maintain existing SaaS design consistency

Testing Requirements:
- manually verify all CRUD flows
- verify frontend and backend communication
- verify MongoDB data persistence
- verify protected routes
- verify admin-only functionality
- verify application flow end-to-end

After completion:
- explain all implemented flows
- explain backend/frontend integration
- provide test instructions
- stop completely
- wait for approval

STOP AFTER COMPLETION.

---

## STEP 25
Implement and finalize the complete production-ready jobs and applications workflow system.

Requirements:

First fully analyze and verify the existing implementation before modifying anything.

Critical Fixes:
- debug why created jobs are not appearing in:
  - featured jobs section
  - jobs explore page
  - related jobs section
- verify frontend-backend synchronization
- verify MongoDB data fetching consistency
- verify published/featured filtering logic
- fix all stale query or response mapping issues

Backend Requirements:
Verify and fully complete:
- create job
- update job
- delete job
- get single job
- get all jobs
- featured jobs API
- apply to job
- save/bookmark job
- fetch user applications
- admin application management

Ensure:
- proper validation
- protected routes
- role-based authorization
- consistent API response structure
- proper error handling
- production-ready architecture

Frontend Requirements:

Admin Features:
- fully functional create/edit/delete job flow
- optimistic UI updates
- proper loading states
- confirmation modals
- instant UI synchronization after mutations

User Features:
- apply to job workflow
- save/bookmark jobs
- applied jobs page
- application tracking system
- duplicate application prevention
- authentication checks before protected actions

Application Management System:
Implement:
- application status system:
  - pending
  - reviewed
  - interview
  - accepted
  - rejected
- admin application management UI
- update application statuses
- applicant management system
- application analytics overview

Toast & Feedback System:
Ensure professional toast feedback for:
- login/register
- job create/update/delete
- application submission
- saved jobs
- profile updates
- AI actions
- API errors

Data Synchronization:
- properly use TanStack Query invalidation
- remove stale states
- ensure real-time UI consistency
- ensure newly created jobs appear instantly everywhere

UX & UI Polish:
- responsive tables/cards
- loading skeletons
- empty states
- mobile dashboard optimization
- smooth transitions
- professional interaction feedback
- maintain premium SaaS UI consistency

Testing Requirements:
Manually verify:
- admin CRUD flows
- frontend-backend communication
- MongoDB persistence
- featured jobs rendering
- jobs listing rendering
- application flow end-to-end
- protected routes
- responsive behavior

Final Verification:
- no broken flows
- no missing data rendering
- no stale UI states
- successful frontend build
- successful backend build
- production-ready user experience

After completion:
- explain all fixes and implemented flows
- explain frontend/backend synchronization
- provide testing instructions
- stop completely
- wait for approval

STOP AFTER COMPLETION.

## STEP 26
Prepare the backend architecture to work properly on Vercel deployment without changing the existing API structure.

Requirements:
- make Express backend compatible with Vercel serverless runtime
- fix MongoDB connection buffering issues
- implement reusable cached mongoose connection
- ensure all /api/v1 routes work correctly
- preserve existing API architecture
- preserve existing frontend API usage
- ensure production deployment compatibility on Vercel

Verify:
- jobs routes
- auth routes
- application routes
- AI routes

After fixing:
- verify deployment readiness
- explain required Vercel configuration
- stop completely