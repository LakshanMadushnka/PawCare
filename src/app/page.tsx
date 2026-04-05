import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustBar } from "@/components/home/TrustBar";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyUsSection } from "@/components/home/WhyUsSection";
import { TeamSection } from "@/components/home/TeamSection";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
	return (
		<>
			<Navbar />
			<main>
				<HeroSection />
				<TrustBar />
				<ServicesSection />
				<WhyUsSection />
				<TeamSection />
				<Testimonials />
				<CtaSection />
			</main>
			<Footer />
		</>
	);
}
