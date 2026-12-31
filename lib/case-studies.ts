import { TrendingUp, Users, Clock, Target, CheckCircle } from "lucide-react";
import { type ColorVariant } from "@/lib/utils";

export const caseStudies = [
    {
        id: "fintech-rewrite",
        title: "FinTech Platform Transformation",
        subtitle: "Complex Rewrite with Process Innovation",
        company: "Routable (YC '17)",
        duration: "6 months",
        teamSize: "6-8 engineers",
        challenge:
            "Accelerate a team that had stalled twice on a critical platform rewrite. The team needed renewed confidence, clearer processes, and a path to breakthrough performance after previous setbacks.",
        solution: [
            "Rebuilt team confidence through early wins and transparent communication",
            "Switched from Scrum to Kanban for rapid iterations and continuous feedback",
            "Implemented non-blocking processes with API stubs and contracts",
            "Fostered team culture of 'collaborative achievement over individual excellence'",
            "Created psychological safety for experimentation and learning from failures",
        ],
        results: [
            {
                metric: "50%",
                description: "Increase in team velocity over our previous standard pace",
                icon: TrendingUp,
            },
            {
                metric: "90%",
                description: "Goal success rate",
                icon: CheckCircle,
            },
        ],
        technologies: ["Django", "React"],
        image: "/images/projects/agile-process-iterative-execution.png",
        link: "/projects/tackling-complex-rewrite-with-process-changes",
        color: "blue" as ColorVariant,
    },
    {
        id: "ai-operating-system",
        title: "Building an AI Operating System for Program Management",
        subtitle: "17 Interconnected Agentic Skills, Not 17 Scripts",
        company: "Operational Technology (OT) SaaS",
        duration: "Ongoing",
        teamSize: "Solo build",
        challenge:
            "Six concurrent projects. Three to five active repos. And a status update that ate one to two hours every week just to reconstruct what actually happened from GitHub, Jira, and half-remembered Slack threads. None of it was hard, exactly. It was just expensive, and expensive doesn't scale by working nights.",
        solution: [
            "Designed 17 agentic skills as one connected system on Claude Code—not seventeen standalone scripts. **/project-setup** writes the config every other skill reads",
            "Gave **/create-ticket** a hard rule: never fabricate a missing field. An empty acceptance-criteria section beats a padded one—the same standard I'd hold a PR against",
            "Built **/observability-audit** to look for monitoring gaps. Included a guardrail to diff against its own last run—changed repos get a full re-audit, untouched ones carry forward at zero cost",
            "The audit skill started inventing findings that sounded right and weren't. So I built **/validate-audit**—a second skill whose only job is catching the first one lying before anything reaches a dev team",
            "Chained a dedicated **/research** skill directly into **/scope**, so a vague 'how would we do X' turns into appropriately sized work items. Supports detail level from 10,000 feet to ready-to-assign tasks.",
        ],
        results: [
            {
                metric: "3-5 hrs",
                description: "Saved every week",
                icon: Clock,
            },
            {
                metric: "15",
                description: "Gaps surfaced in a codebase I'd never touched",
                icon: Target,
            },
            {
                metric: "5-10 hrs",
                description: "Saved on a single research spike",
                icon: TrendingUp,
            },
        ],
        technologies: ["Claude Code", "Agentic Skills", "Jira (MCP)", "GitHub CLI"],
        image: null,
        link: "/projects/building-an-ai-operating-system-for-program-management",
        color: "orange" as ColorVariant,
    },
    {
        id: "content-system",
        title: "Content Build System Architecture",
        subtitle: "Python & Docker Automation Platform",
        company: "Training & Certification Company",
        duration: "3 months",
        teamSize: "Solo project",
        challenge:
            "Empower a content team to work independently by creating a build system that eliminates their dependency on engineering resources, while maintaining quality and consistency.",
        solution: [
            "Collaborated closely with content team to understand their workflow pain points",
            "Developed modular Python scripts for content processing",
            "Built Dockerized Bottle.py API server for build management",
            "Created Jenkins automation for nightly and ad-hoc builds",
            "Provided training and documentation to ensure team autonomy",
        ],
        results: [
            {
                metric: "<1 min",
                description: "Individual file rebuild time",
                icon: Clock,
            },
            {
                metric: "<10 min",
                description: "Full site rebuild time",
                icon: TrendingUp,
            },
            {
                metric: "100%",
                description: "Developer independence for content team",
                icon: Users,
            },
        ],
        technologies: ["Python", "Docker", "Bottle.py", "Jenkins", "DITA", "JavaScript"],
        image: "/images/projects/content-build-system-with-python-and-docker.png",
        link: "/projects/content-build-system-with-python-and-docker",
        color: "green" as ColorVariant,
    },
    {
        id: "ai-study-paths",
        title: "AI-Powered Learning Platform",
        subtitle: "TypeScript & Machine Learning Integration",
        company: "Freelance Project",
        duration: "4 months",
        teamSize: "2 engineers",
        challenge:
            "Lead a small team to build an AI/ML powered study path solution that increases user engagement while mentoring a junior developer through their first complex project.",
        solution: [
            "Mentored junior developer through AI/ML integration challenges",
            "Integrated with Azure Machine Learning for path recommendations",
            "Developed a TypeScript-based application for personalized learning",
            "Created adaptive learning system based on user performance",
            "Established code review practices and knowledge sharing sessions",
        ],
        results: [
            {
                metric: "40%",
                description: "Increase in user engagement",
                icon: TrendingUp,
            },
            {
                metric: "85%",
                description: "Course completion rate improvement",
                icon: Target,
            },
        ],
        technologies: ["TypeScript", "Azure Machine Learning"],
        image: null,
        link: "",
        color: "purple" as ColorVariant,
    },
];

export type CaseStudy = (typeof caseStudies)[number];

export function getCaseStudy(slug: string): CaseStudy | undefined {
    return caseStudies.find((study) => study.link === `/projects/${slug}`);
}

// Follows the order above and wraps around. Projects that aren't case studies lead to the first one.
export function getNextCaseStudy(slug: string): CaseStudy {
    const linked = caseStudies.filter((study) => study.link);
    const index = linked.findIndex((study) => study.link === `/projects/${slug}`);

    return linked[(index + 1) % linked.length];
}
