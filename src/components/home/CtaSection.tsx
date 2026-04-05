import { Button } from "@/components/ui/Button";
import { RevealWrapper } from "@/components/ui/RevealWrapper";

export function CtaSection() {
	return (
		<section className="cta-section" id="book">
			<RevealWrapper className="cta-box">
				<div className="cta-text">
					<h2>
						Your Pet Deserves
						<br />
						the Best Care Today
					</h2>
					<p>
						Book an appointment in under 60 seconds. No waiting, no hassle,
						just expert care for your beloved companion.
					</p>
				</div>

				<div>
					<Button href="#contact" className="btn-cta-white">
						📅 Book Now →
					</Button>
				</div>
			</RevealWrapper>
		</section>
	);
}
