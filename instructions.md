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
Add loading states, transitions, polish.

STOP AFTER COMPLETION.

---

## STEP 22
Final responsiveness optimization.

STOP AFTER COMPLETION.

---

## STEP 23
Deployment optimization.

STOP AFTER COMPLETION.

---

# FINAL PROJECT GOAL

The final project must:
- look like a real SaaS startup
- feel premium
- be responsive
- be smooth
- contain meaningful AI
- demonstrate production-level frontend architecture
- demonstrate backend engineering skills
- demonstrate clean UI/UX thinking
- demonstrate reusable component architecture
- demonstrate professional animations

The project must impress:
- recruiters
- senior developers
- evaluators
- clients

The project should never feel like:
- a tutorial project
- a beginner project
- a university assignment

It must feel like:
"A real startup product."