import Image from "next/image";
import Link from "next/link";
import { SocialIcon } from "react-social-icons";
import { ArrowRight, Mail } from "lucide-react";

const STATS = [
    { metric: "13 engineers", label: "Led across 4 teams at CourseKey" },
    { metric: "50% faster", label: "Than our previous pace at Routable" },
    { metric: "3–5 hours", label: "Saved every week by my 17-skill AI toolkit" },
];

export default function Hero() {
    return (
        <section className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12 lg:py-8">
            {/* Profile Image */}
            <div className="flex-shrink-0 relative">
                <Image
                    src="/images/profile-pic.png"
                    width={240}
                    height={240}
                    alt="Jeffrey Barron"
                    className="rounded-3xl"
                    loading="eager"
                    fetchPriority="high"
                />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-green-700 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-white rounded-full" aria-hidden="true" />
                    Open to EM roles
                </div>
            </div>

            {/* Hero Content */}
            <div className="flex-1 text-center lg:text-left">
                <h1 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-3">Jeffrey Barron</h1>
                <p className="text-4xl lg:text-5xl font-bold tracking-tight text-balance text-gray-900 dark:text-white mb-6">
                    Engineering manager for teams learning to build with AI.
                </p>
                <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
                    AI is confident, but dumb. That&apos;s why great teams still matter. I help engineers ship faster
                    with it and keep their judgment sharp. AI builds, a human decides.
                </p>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
                    <Link
                        href="#work"
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors focus-ring"
                    >
                        See my work
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                    <a
                        href="mailto:me@jeffreybarron.dev"
                        className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 text-gray-900 dark:text-white px-6 py-3 rounded-xl font-semibold transition-colors focus-ring"
                    >
                        <Mail className="w-5 h-5" />
                        Email me
                    </a>
                    <div className="flex gap-3">
                        <SocialIcon
                            url="https://www.linkedin.com/in/jeffreyabarron/"
                            style={{ height: 44, width: 44 }}
                            className="hover:opacity-80 transition-opacity"
                        />
                        <SocialIcon
                            url="https://github.com/barronbud"
                            style={{ height: 44, width: 44 }}
                            className="hover:opacity-80 transition-opacity"
                        />
                    </div>
                </div>

                {/* Stats */}
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-gray-200 dark:border-gray-700 pt-8">
                    {STATS.map(({ metric, label }) => (
                        <div key={metric} className="flex flex-col-reverse justify-end">
                            <dt className="text-sm text-gray-600 dark:text-gray-400">{label}</dt>
                            <dd className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{metric}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
