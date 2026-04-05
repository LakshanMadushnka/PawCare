import { TESTIMONIALS } from "@/lib/constants";
import { RevealWrapper } from "@/components/ui/RevealWrapper";

export function TestimonialSwiper() {
	return (
		<div className="testimonials-grid">
			{TESTIMONIALS.map((item, index) => (
				<RevealWrapper
					key={item.name}
					className="testi-card"
					style={{ transitionDelay: `${index * 0.1}s` }}
				>
					<div className="testi-stars">★★★★★</div>
					<p className="testi-text">&quot;{item.quote}&quot;</p>
					<div className="testi-author">
						<div className="testi-avatar">{item.avatarInitial}</div>
						<div>
							<div className="testi-name">{item.name}</div>
							<div className="testi-pet">{item.petLabel}</div>
						</div>
					</div>
				</RevealWrapper>
			))}
		</div>
	);
}
