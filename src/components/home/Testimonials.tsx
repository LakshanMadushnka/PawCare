import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TestimonialSwiper } from "@/components/home/TestimonialSwiper";

export function Testimonials() {
	return (
		<section className="testimonials" id="testimonials">
			<RevealWrapper>
				<SectionHeader
					tag="Happy Families"
					title={
						<>
							What Pet Parents
							<br />
							Say About Us
						</>
					}
				/>
			</RevealWrapper>

			<TestimonialSwiper />
		</section>
	);
}
