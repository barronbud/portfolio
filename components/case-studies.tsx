import { TrendingUp, Code, Target, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Markdown from "markdown-to-jsx";
import { caseStudies } from "@/lib/case-studies";
import { getColorClasses } from "@/lib/utils";

export default function CaseStudies() {
    return (
        <div className="mb-16">
            <div className="text-center mb-12">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">Case Studies</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                    Real-world examples of how I&apos;ve transformed teams and delivered exceptional results across
                    diverse technical challenges
                </p>
            </div>

            <div className="space-y-16">
                {caseStudies.map((study, index) => {
                    const colors = getColorClasses(study.color);

                    return (
                        <div
                            key={study.id}
                            className={`group ${colors.bg} ${colors.border} border-2 rounded-3xl p-8 lg:p-12 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2`}
                        >
                            {/* Header */}
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8">
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span
                                            className={`px-4 py-2 ${colors.bg} ${colors.border} border rounded-full text-sm font-semibold ${colors.icon}`}
                                        >
                                            Case Study {index + 1}
                                        </span>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">
                                            {study.company}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                        {study.title}
                                    </h2>
                                    <p className={`text-lg font-medium ${colors.icon} mb-4`}>{study.subtitle}</p>
                                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                                        <span>📅 {study.duration}</span>
                                        <span>👥 {study.teamSize}</span>
                                    </div>
                                </div>

                                {study.image && (
                                    <div className="mt-6 lg:mt-0 lg:ml-8">
                                        <div className="w-full lg:w-64 h-48 bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                                            <Image
                                                src={study.image}
                                                alt={study.title}
                                                width={256}
                                                height={192}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Challenge */}
                            <div className="mb-8">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                                    <Target className="w-5 h-5 text-red-500" />
                                    Challenge
                                </h3>
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                    <Markdown options={{ forceInline: true }}>{study.challenge}</Markdown>
                                </p>
                            </div>

                            {/* Solution */}
                            <div className="mb-8">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <Code className="w-5 h-5 text-blue-500" />
                                    Solution & Approach
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {study.solution.map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-3">
                                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                            <span className="text-gray-700 dark:text-gray-300 text-sm">
                                                <Markdown options={{ forceInline: true }}>{item}</Markdown>
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Results */}
                            <div className="mb-8">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-green-500" />
                                    Results & Impact
                                </h3>
                                <div className="flex flex-col sm:flex-row gap-4 lg:gap-10">
                                    {study.results.map((result, idx) => {
                                        const Icon = result.icon;
                                        return (
                                            <div
                                                key={idx}
                                                className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-4 rounded-xl border border-white/20 dark:border-gray-700/20 text-center group-hover:scale-105 transition-transform flex-1"
                                            >
                                                <Icon className={`w-6 h-6 ${colors.icon} mx-auto mb-2`} />
                                                <div className={`text-2xl font-bold ${colors.icon} mb-1`}>
                                                    {result.metric}
                                                </div>
                                                <div className="text-xs text-gray-600 dark:text-gray-400">
                                                    <Markdown options={{ forceInline: true }}>{result.description}</Markdown>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Technologies */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {study.technologies.map((tech, idx) => (
                                    <span
                                        key={idx}
                                        className="px-3 py-1 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full border border-white/20 dark:border-gray-700/20"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* CTA */}
                            {study.link && (
                                <div className="flex justify-end">
                                    <Link
                                        href={study.link}
                                        className={`${colors.button} text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2`}
                                    >
                                        View Full Details
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 text-center">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Ready to Tackle Your Next Challenge?
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                        Let&apos;s discuss how these proven methodologies and leadership approaches can drive success
                        for your engineering team.
                    </p>
                    <a
                        href="mailto:me@jeffreybarron.dev"
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        Let&apos;s Connect
                        <ArrowRight className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </div>
    );
}
