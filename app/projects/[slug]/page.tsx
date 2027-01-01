import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ContactCTA from "@/components/contact-cta";
import { CustomMDX } from "@/components/mdx";
import { getProjectPosts } from "@/app/mdx-utils";
import { generatePostMetadata } from "@/lib/metadata-utils";
import { JsonLdScript } from "@/components/json-ld-script";
import { NextCaseStudy } from "@/components/next-case-study";
import { getCaseStudy, getNextCaseStudy } from "@/lib/case-studies";

export async function generateStaticParams() {
    const posts = getProjectPosts();

    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = getProjectPosts().find((post) => post.slug === slug);

    if (!post) {
        return;
    }

    return generatePostMetadata({ post, type: "projects" });
}

export default async function Blog({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = getProjectPosts().find((post) => post.slug === slug);

    if (!post) {
        notFound();
    }

    const study = getCaseStudy(slug);

    return (
        <div className="max-w-5xl mx-auto mb-20">
            <JsonLdScript post={post} type="projects" />
            <header className="max-w-[44rem] mx-auto">
                <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-2 mb-6 font-medium text-blue-600 dark:text-blue-400 hover:underline focus-ring"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Case Studies
                </Link>
                <h1 className="title font-semibold text-3xl tracking-tighter">{post.metadata.title}</h1>
                {study && (
                    <>
                        <p className="mt-3 text-gray-600 dark:text-gray-400">
                            {[study.company, study.duration, study.teamSize].join(" · ")}
                        </p>
                        <dl className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-6 py-6 border-y border-gray-200 dark:border-gray-700">
                            {study.results.map((result) => (
                                <div key={result.metric} className="flex flex-col-reverse justify-end flex-1">
                                    <dt className="text-sm text-gray-600 dark:text-gray-400">{result.description}</dt>
                                    <dd className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {result.metric}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </>
                )}
            </header>
            <article className="prose prose-centered">
                <CustomMDX source={post.content} />
            </article>
            <div className="mt-16 space-y-12">
                <NextCaseStudy study={getNextCaseStudy(slug)} />
                <ContactCTA />
            </div>
        </div>
    );
}
