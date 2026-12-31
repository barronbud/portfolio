import HiringInnovation from "@/components/hiring-innovation";
import { PageContainer } from "@/components/ui/page-container";
import { generatePageMetadata } from "@/lib/metadata-utils";

export const metadata = generatePageMetadata({
    title: "Hiring Innovation & Philosophy",
    description:
        "Revolutionizing technical hiring through human-centered approaches, practical assessments, and transparent communication.",
    path: "/hiring",
});

export default function HiringPage() {
    return (
        <PageContainer>
            <HiringInnovation />
        </PageContainer>
    );
}
