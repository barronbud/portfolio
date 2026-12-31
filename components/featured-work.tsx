import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FEATURED = [
    {
        context: "AI operating system for program management",
        title: "I built an AI to audit code. Then I built another to catch it lying.",
        description:
            "17 connected Claude Code skills that handle status reports, research, and tickets, with a human approving anything that ships.",
        result: "3–5 hours saved every week",
        href: "/projects/building-an-ai-operating-system-for-program-management",
    },
    {
        context: "Platform rewrite at Routable (YC '17)",
        title: "Two attempts had stalled. We changed how the team worked.",
        description:
            "A newly formed team, a tightly coupled fintech platform, and a move from Scrum to Kanban with small, non-blocking changes.",
        result: "50% faster than our previous pace",
        href: "/projects/tackling-complex-rewrite-with-process-changes",
    },
];

export default function FeaturedWork() {
    return (
        <section id="work" className="scroll-mt-28">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Featured work</h2>
                <div className="flex gap-6 font-medium text-blue-600 dark:text-blue-400">
                    <Link href="/case-studies" className="hover:underline focus-ring">
                        All case studies
                    </Link>
                    <Link href="/results" className="hover:underline focus-ring">
                        Results
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {FEATURED.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="group flex flex-col p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors focus-ring"
                    >
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.context}</p>
                        <h3 className="text-2xl font-bold text-balance text-gray-900 dark:text-white mb-4">
                            {item.title}
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">{item.description}</p>
                        <p className="mt-auto font-semibold text-gray-900 dark:text-white mb-4">{item.result}</p>
                        <span className="inline-flex items-center gap-2 font-medium text-blue-600 dark:text-blue-400 group-hover:underline">
                            Read the case study
                            <ArrowRight className="w-4 h-4" />
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
