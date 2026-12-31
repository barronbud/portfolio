import Hero from "@/components/hero";
import FeaturedWork from "@/components/featured-work";
import Recommendations from "@/components/recommendations";
import HowILead from "@/components/how-i-lead";
import ContactCTA from "@/components/contact-cta";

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
