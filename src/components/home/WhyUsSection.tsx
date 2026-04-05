import Image from "next/image";
import { PHOTO_STRIP, WHY_ITEMS } from "@/lib/constants";
import { RevealWrapper } from "@/components/ui/RevealWrapper";

export function WhyUsSection() {
	return (
		<>
			<div className="photo-strip" aria-label="Veterinary care gallery">
				{PHOTO_STRIP.map((item) => (
					<div key={item.image} className="photo-item" style={{ flex: item.flex }}>
						<Image
							src={item.image}
							alt={item.alt}
							width={600}
							height={300}
							sizes="(max-width: 900px) 33vw, 20vw"
						/>
					</div>
				))}
			</div>

			<section className="why-us">
				<div className="why-inner">
					<RevealWrapper className="why-image-wrap">
						<div className="why-img-box">
							<Image
								src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=800&q=80&fit=crop"
								alt="Vet examining a dog"
								fill
								sizes="(max-width: 900px) 100vw, 520px"
							/>
						</div>
						<div className="why-badge-float">
							<span className="why-badge-num">98%</span>
							<span className="why-badge-label">Client Satisfaction</span>
						</div>
					</RevealWrapper>

					<RevealWrapper style={{ transitionDelay: "0.2s" }}>
						<span className="section-tag">Why Choose Us</span>
						<h2 className="section-title" style={{ textAlign: "left" }}>
							More Than Just
							<br />
							a Vet Clinic
						</h2>

						<ul className="why-list">
							{WHY_ITEMS.map((item) => (
								<li key={item.title} className="why-item">
									<div className="why-item-icon">{item.icon}</div>
									<div>
										<h4>{item.title}</h4>
										<p>{item.description}</p>
									</div>
								</li>
							))}
						</ul>
					</RevealWrapper>
				</div>
			</section>
		</>
	);
}
