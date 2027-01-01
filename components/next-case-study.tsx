import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { type CaseStudy } from "@/lib/case-studies";

export function NextCaseStudy({ study }: { study: CaseStudy }) {
    return (
        <Link
            href={study.link}
            className="group flex items-center justify-between gap-6 p-6 lg:p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors focus-ring"
        >
            <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Next case study</p>
                <h2 className="text-2xl font-bold text-balance text-gray-900 dark:text-white mb-2">{study.title}</h2>
                <p className="text-gray-700 dark:text-gray-300">{study.company}</p>
            </div>
            <ArrowRight className="w-6 h-6 shrink-0 text-blue-600 dark:text-blue-400" />
        </Link>
    );
}
