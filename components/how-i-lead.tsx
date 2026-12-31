import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PROMISES = [
    "I add only as much process as necessary.",
    "I protect the team's focus.",
    "I clear blockers and get questions answered.",
];

export default function HowILead() {
    return (
        <section>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">How I lead</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                What I told my first team to expect from me. It still holds.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8">
                {PROMISES.map((promise) => (
                    <li
                        key={promise}
                        className="border-t-2 border-blue-600 dark:border-blue-400 pt-4 text-xl font-semibold text-balance text-gray-900 dark:text-white"
                    >
                        {promise}
                    </li>
                ))}
            </ul>
            <Link
                href="/philosophy"
                className="inline-flex items-center gap-2 font-medium text-blue-600 dark:text-blue-400 hover:underline focus-ring"
            >
                More on how I lead
                <ArrowRight className="w-4 h-4" />
            </Link>
        </section>
    );
}
