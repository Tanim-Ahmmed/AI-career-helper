export type NavigationItem = {
  label: string;
  href: string;
};

export const publicNavItems: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Jobs", href: "/jobs" },
  { label: "Companies", href: "/companies" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "Login", href: "/login" },
];

export const loggedInNavItems: NavigationItem[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Applications", href: "/dashboard/applications" },
  { label: "Saved Jobs", href: "/dashboard/saved-jobs" },
  { label: "AI Tools", href: "/dashboard/resume-analyzer" },
  { label: "Profile", href: "/dashboard/profile-settings" },
];

export const resourceMenuItems: NavigationItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Contact", href: "/contact" },
];
