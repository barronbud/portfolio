import { ImageResponse } from "next/og";

const DEFAULT_TITLE = "Engineering manager for teams learning to build with AI";

export function GET(request: Request) {
    const title = new URL(request.url).searchParams.get("title") || DEFAULT_TITLE;

    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    width: "100%",
                    height: "100%",
                    padding: 80,
                    backgroundColor: "#111827",
                    borderBottom: "16px solid #2563eb",
                    color: "#ffffff",
                }}
            >
                <div style={{ display: "flex", fontSize: 36, color: "#60a5fa" }}>Jeffrey Barron</div>
                <div style={{ display: "flex", fontSize: title.length > 40 ? 68 : 88, lineHeight: 1.15 }}>
                    {title}
                </div>
                <div style={{ display: "flex", fontSize: 30, color: "#9ca3af" }}>jeffreybarron.dev</div>
            </div>
        ),
        { width: 1200, height: 630 }
    );
}
