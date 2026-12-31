export interface NavItem {
    name: string;
    // Extra path prefixes that belong to this section but don't sit under its URL
    alsoMatches?: string[];
    subItems?: {
        [key: string]: {
            name: string;
        };
    };
}

export const navItems: { [key: string]: NavItem } = {
    "/case-studies": {
        name: "Work",
        alsoMatches: ["/projects/"],
        subItems: {
            "/case-studies": {
                name: "Case Studies",
            },
            "/results": {
                name: "Results",
            },
        },
    },
    "/articles": {
        name: "Writing",
        subItems: {
            "/articles/category/general": {
                name: "General",
            },
            "/articles/category/how-i-hire": {
                name: "How I Hire",
            },
        },
    },
    "/philosophy": {
        name: "About",
        subItems: {
            "/philosophy": {
                name: "Leadership Philosophy",
            },
            "/hiring": {
                name: "Hiring Approach",
            },
        },
    },
};

export function isInSection(pathname: string, path: string, item: NavItem): boolean {
    return (
        pathname === path ||
        pathname in (item.subItems ?? {}) ||
        [`${path}/`, ...(item.alsoMatches ?? [])].some((prefix) => pathname.startsWith(prefix))
    );
}
