import Hero from "@/components/hero";
import FeaturedWork from "@/components/featured-work";
import Recommendations from "@/components/recommendations";
import HowILead from "@/components/how-i-lead";
import ContactCTA from "@/components/contact-cta";
import { generatePageMetadata } from "@/lib/metadata-utils";

export const metadata = generatePageMetadata({
    title: "Jeffrey Barron | Engineering Manager",
    description:
        "Engineering manager for teams learning to build with AI. I've led 13 engineers across four teams and raised velocity 50% over our previous standard pace.",
    path: "/",
    absoluteTitle: true,
    imageTitle: "Engineering manager for teams learning to build with AI",
});

export const dynamic = "force-dynamic";

export default function Page() {
    return (
        <div className="space-y-20 lg:space-y-28 mb-20">
            <Hero />
            <FeaturedWork />
            <Recommendations />
            <HowILead />
            <ContactCTA />
        </div>
    );
}
