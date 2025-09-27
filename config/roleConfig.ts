export type Role = "jobseeker" | "recruiter" | "admin";

export const roleConfig: Record<
    Role,
    { title: string; menu: { label: string; href: string }[] }
> = {
    jobseeker: {
        title: "Jobseeker Dashboard",
        menu: [
            { label: "Jobs", href: "/jobseeker/jobs" },
            { label: "Saved Jobs", href: "/jobseeker/saved" },
            { label: "Profile", href: "/jobseeker/profile" },
        ],
    },
    recruiter: {
        title: "Recruiter Dashboard",
        menu: [
            { label: "Post a Job", href: "/recruiter/create" },
            { label: "My Jobs", href: "/recruiter/jobs" },
            { label: "Candidates", href: "/recruiter/candidates" },
        ],
    },
    admin: {
        title: "Admin Dashboard",
        menu: [
            { label: "Users", href: "/admin/users" },
            { label: "Reports", href: "/admin/reports" },
            { label: "Settings", href: "/admin/settings" },
        ],
    },
};
