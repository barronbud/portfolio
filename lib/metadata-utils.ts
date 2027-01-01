import { Metadata } from "next";
import { baseUrl } from "@/app/sitemap";
import { Post } from "@/app/mdx-utils";

export interface PostMetadataOptions {
    post: Post;
    type: "articles" | "projects";
}

export interface JsonLdSchema {
    "@context": string;
    "@type": string;
    headline: string;
    datePublished: string;
    dateModified: string;
    description: string;
    image: string;
    url: string;
    author: {
        "@type": string;
        name: string;
        url: string;
    };
}

const siteName = "Jeffrey Barron";

function shareImage(title: string) {
    return {
        url: `/og?title=${encodeURIComponent(title)}`,
        width: 1200,
        height: 630,
        alt: title,
    };
}

export interface PageMetadataOptions {
    title: string;
    description: string;
    path: string;
    // Use the title as-is instead of appending the site name
    absoluteTitle?: boolean;
    // Text for the share image, when it should differ from the title
    imageTitle?: string;
}

// Next merges metadata shallowly, so each page has to supply its full openGraph object
export function generatePageMetadata({
    title,
    description,
    path,
    absoluteTitle = false,
    imageTitle = title,
}: PageMetadataOptions): Metadata {
    const image = shareImage(imageTitle);

    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            type: "website",
            siteName,
            locale: "en_US",
            url: path,
            images: [image],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
    };
}

export function getPostDescription(post: Post): string {
    return post.metadata.summary || post.metadata.description || post.preview;
}

export function generatePostMetadata({
    post,
    type,
}: PostMetadataOptions): Metadata {
    const { title, publishedAt: publishedTime } = post.metadata;
    const description = getPostDescription(post);
    const path = `/${type}/${post.slug}`;
    const image = shareImage(title);

    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            type: "article",
            publishedTime,
            siteName,
            locale: "en_US",
            url: path,
            images: [image],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
    };
}

export function generateJsonLdSchema({
    post,
    type,
}: PostMetadataOptions): JsonLdSchema {
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.metadata.title,
        datePublished: post.metadata.publishedAt,
        dateModified: post.metadata.publishedAt,
        description: getPostDescription(post),
        image: post.metadata.image
            ? `${baseUrl}${post.metadata.image}`
            : `${baseUrl}${shareImage(post.metadata.title).url}`,
        url: `${baseUrl}/${type}/${post.slug}`,
        author: {
            "@type": "Person",
            name: "Jeffrey Barron",
            url: baseUrl,
        },
    };
}

// Helper function to generate JSON-LD script content
export function getJsonLdScriptContent({
    post,
    type,
}: PostMetadataOptions): string {
    const schema = generateJsonLdSchema({ post, type });
    return JSON.stringify(schema);
}
