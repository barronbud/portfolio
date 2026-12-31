import LeadershipResults from "@/components/leadership-results";
import { PageContainer } from "@/components/ui/page-container";
import { generatePageMetadata } from "@/lib/metadata-utils";

export const metadata = generatePageMetadata({
    title: "Results & Impact",
    description:
        "Proven track record of delivering measurable results that drive business value and team success. 50% team velocity increase, 60% time savings, and 20+ engineers successfully led.",
    path: "/results",
});

export default function ResultsPage() {
    return (
        <PageContainer>
            <LeadershipResults />
        </PageContainer>
    );
}
