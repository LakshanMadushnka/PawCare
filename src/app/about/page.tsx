import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RevealWrapper } from "@/components/ui/RevealWrapper";

const values = [
	{
		title: "Compassion First",
		icon: "❤️",
		text: "Every visit starts with empathy. We create a calm, low-stress environment for every pet and every parent.",
	},
	{
		title: "Clinical Excellence",
		icon: "🎓",
		text: "Our team follows evidence-based protocols with modern diagnostics and continuous medical training.",
	},
	{
		title: "Transparent Care",
		icon: "🔍",
		text: "We explain every option clearly, share treatment plans openly, and support informed decisions.",
	},
	{
		title: "Always Available",
		icon: "🚑",
		text: "From preventive checkups to urgent support, we are committed to dependable care when it matters most.",
	},
];

const milestones = [
	{ year: "2011", title: "PawCare Founded", note: "Started as a two-room neighborhood clinic." },
	{ year: "2016", title: "Advanced Diagnostics", note: "Added digital X-ray, ultrasound, and in-house lab testing." },
	{ year: "2021", title: "Specialist Expansion", note: "Built surgery and dental specialties with dedicated care teams." },
	{ year: "2026", title: "Trusted by 8K+ Families", note: "Grew into one of the region's most loved veterinary centers." },
];

export default function AboutPage() {
	return (
		<>
			<Navbar />
			<main>
				<section className="about-hero">
					<div className="about-hero-copy">
						<span className="about-chip">🐾 About PawCare</span>
						<h1>
							Built by Animal Lovers,
							<br />
							Trusted by <em>Pet Families</em>
						</h1>
						<p>
							PawCare is a modern veterinary clinic blending compassionate care,
							expert medicine, and thoughtful technology. Our purpose is simple:
							healthier pets and happier families.
						</p>
						<div className="about-hero-stats">
							<div>
								<strong>15+</strong>
								<span>Years of Service</span>
							</div>
							<div>
								<strong>8K+</strong>
								<span>Pets Treated</span>
							</div>
							<div>
								<strong>4.9★</strong>
								<span>Average Rating</span>
							</div>
						</div>
					</div>

					<div className="about-hero-visual">
						<div className="about-hero-image">
							<Image
								src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=1200&q=80&fit=crop"
								alt="Veterinarian smiling with a dog"
								fill
								priority
								sizes="(max-width: 900px) 100vw, 520px"
							/>
						</div>
						<div className="about-floating-note">⭐ Fear-Free Approach</div>
						<div className="about-floating-note second">🩺 Board-Certified Team</div>
					</div>
				</section>

				<section className="about-values">
					<RevealWrapper>
						<div className="section-header">
							<span className="section-tag">Our Core Values</span>
							<h2 className="section-title">How We Care, Every Day</h2>
							<p className="section-sub">
								Our values guide every consultation, every procedure, and every
								conversation at PawCare.
							</p>
						</div>
					</RevealWrapper>

					<div className="about-values-grid">
						{values.map((value, idx) => (
							<RevealWrapper
								key={value.title}
								className="about-value-card"
								style={{ transitionDelay: `${idx * 0.1}s` }}
							>
								<div className="about-value-icon">{value.icon}</div>
								<h3>{value.title}</h3>
								<p>{value.text}</p>
							</RevealWrapper>
						))}
					</div>
				</section>

				<section className="about-story">
					<div className="about-story-inner">
						<RevealWrapper>
							<h2 className="section-title" style={{ textAlign: "left" }}>
								Our Story in Milestones
							</h2>
							<p className="about-story-lead">
								We started with one mission: to make world-class veterinary care
								feel human, kind, and accessible.
							</p>
						</RevealWrapper>

						<div className="about-timeline">
							{milestones.map((item, idx) => (
								<RevealWrapper
									key={item.year}
									className="about-timeline-item"
									style={{ transitionDelay: `${idx * 0.08}s` }}
								>
									<span className="about-year">{item.year}</span>
									<div>
										<h4>{item.title}</h4>
										<p>{item.note}</p>
									</div>
								</RevealWrapper>
							))}
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
}
