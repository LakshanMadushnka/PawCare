import { SERVICES } from "@/lib/constants";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ServicesSection() {
	return (
		<section className="services" id="services">
			<RevealWrapper>
				<SectionHeader
					tag="What We Offer"
					title={
						<>
							Comprehensive Care for
							<br />
							Every Kind of Pet
						</>
					}
					subtitle="From routine wellness exams to advanced surgical procedures, we provide complete veterinary care under one roof."
				/>
			</RevealWrapper>

			<div className="services-grid">
				{SERVICES.map((service, index) => (
					<RevealWrapper
						key={service.title}
						className="service-card"
						style={{ transitionDelay: `${index * 0.1}s` }}
					>
						<div className="service-icon">{service.icon}</div>
						<h3>{service.title}</h3>
						<p>{service.description}</p>
						<a href="#" className="service-link">
							Learn more -&gt;
						</a>
					</RevealWrapper>
				))}
			</div>
		</section>
	);
}
