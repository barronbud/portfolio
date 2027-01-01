import { baseUrl } from "@/app/sitemap";
import { getBlogPosts } from "@/app/mdx-utils";
import { getPostDescription } from "@/lib/metadata-utils";

function escapeXml(text: string) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

export async function GET() {
    const allBlogs = await getBlogPosts();

    const itemsXml = allBlogs
        .sort((a, b) => {
            if (
                new Date(a.metadata.publishedAt) >
                new Date(b.metadata.publishedAt)
            ) {
                return -1;
            }
            return 1;
        })
        .map(
            (post) =>
                `<item>
          <title>${escapeXml(post.metadata.title)}</title>
          <link>${baseUrl}/articles/${post.slug}</link>
          <description>${escapeXml(getPostDescription(post))}</description>
          <pubDate>${new Date(
              post.metadata.publishedAt
          ).toUTCString()}</pubDate>
        </item>`
        )
        .join("\n");

    const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
        <title>Jeffrey Barron</title>
        <link>${baseUrl}</link>
        <description>Articles on engineering leadership by Jeffrey Barron</description>
        ${itemsXml}
    </channel>
  </rss>`;

    return new Response(rssFeed, {
        headers: {
            "Content-Type": "text/xml",
        },
    });
}
