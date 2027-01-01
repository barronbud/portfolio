import { categories } from "@/app/categories";
import { getBlogPosts, getProjectPosts } from "@/app/mdx-utils";

export const baseUrl = "https://www.jeffreybarron.dev";

export default async function sitemap() {
    const blogs = getBlogPosts().map((post) => ({
        url: `${baseUrl}/articles/${post.slug}`,
        lastModified: post.metadata.publishedAt,
    }));

    const projects = getProjectPosts().map((post) => ({
        url: `${baseUrl}/projects/${post.slug}`,
        lastModified: post.metadata.publishedAt,
    }));

    const routes = [
        "",
        "/case-studies",
        "/results",
        "/philosophy",
        "/hiring",
        "/articles",
        ...categories.map((category) => `/articles/category/${category.slug}`),
    ].map((route) => ({ url: `${baseUrl}${route}` }));

    return [...routes, ...blogs, ...projects];
}
