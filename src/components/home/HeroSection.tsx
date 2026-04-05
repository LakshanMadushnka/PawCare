import Image from "next/image";
import { Fragment } from "react";
import { HERO_FLOAT_CARDS, HERO_STATS } from "@/lib/constants";
import { FloatCard } from "@/components/ui/FloatCard";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
	return (
		<section className="hero">
			<div className="hero-content">
				<div className="hero-badge">
					<span className="badge-dot" />
					Trusted Veterinary Care
				</div>

				<h1>
					Where Every Pet
					<br />
					Gets <em>Exceptional</em>
					<br />
					Care and Love
				</h1>

				<p>
					Compassionate, expert veterinary care for your beloved companions.
					From routine check-ups to advanced treatments, your pet deserves the
					very best.
				</p>

				<div className="hero-actions">
					<Button href="#book" className="btn-primary">
						📅 Book Appointment
					</Button>
					<Button href="#services" className="btn-secondary">
						<span className="arrow-circle">→</span>
						Explore Services
					</Button>
				</div>

				<div className="hero-stats">
					{HERO_STATS.map((stat, index) => (
						<Fragment key={stat.label}>
							<div className="stat">
								<span className="stat-num">
									{stat.value}
										{stat.label === "Avg. Rating" ? "★" : ""}
								</span>
								<span className="stat-label">{stat.label}</span>
							</div>
							{index < HERO_STATS.length - 1 ? (
								<div className="stat-divider" aria-hidden="true" />
							) : null}
						</Fragment>
					))}
				</div>
			</div>

			<div className="hero-visual">
				<div className="hero-card-main">
					<Image
						src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80&fit=crop"
						alt="Happy dog at vet"
						fill
						priority
						sizes="(max-width: 900px) 100vw, 420px"
					/>

					<div className="fc-rating">
						<div className="stars">★★★★★</div>
						<strong style={{ fontSize: "0.82rem", color: "var(--dark)" }}>
							4.9/5
						</strong>
						<span style={{ fontSize: "0.78rem", color: "var(--gray-text)" }}>
							from 2,400+ reviews
						</span>
					</div>
				</div>

				{HERO_FLOAT_CARDS.map((card) => (
					<FloatCard key={card.id} card={card} />
				))}
			</div>
		</section>
	);
}
