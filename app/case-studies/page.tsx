import CaseStudies from "@/components/case-studies";
import { PageContainer } from "@/components/ui/page-container";
import { generatePageMetadata } from "@/lib/metadata-utils";

export const metadata = generatePageMetadata({
    title: "Case Studies & Project Portfolio",
    description:
        "Detailed case studies showcasing successful engineering leadership projects, team transformations, and technical implementations.",
    path: "/case-studies",
});

export default function CaseStudiesPage() {
    return (
        <PageContainer>
            <CaseStudies />
        </PageContainer>
    );
}
