import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

const reviews = [
	{
		name: "Emily R.",
		pet: "Bella (Golden Retriever)",
		rating: "★★★★★",
		text: "The vets were so gentle with Bella and explained every step clearly. We felt supported from check-in to follow-up.",
	},
	{
		name: "Michael T.",
		pet: "Milo (Domestic Cat)",
		rating: "★★★★★",
		text: "Quick diagnosis, kind staff, and very clean clinic. Milo recovered faster than expected after treatment.",
	},
	{
		name: "Sofia L.",
		pet: "Rocky (French Bulldog)",
		rating: "★★★★★",
		text: "Booking was easy and the team gave us practical home-care tips. Rocky is happier and healthier now.",
	},
	{
		name: "Daniel K.",
		pet: "Luna (Tabby Cat)",
		rating: "★★★★☆",
		text: "Very professional team and transparent pricing. We appreciate how patient they were with our questions.",
	},
];

export default function ReviewsPage() {
	return (
		<>
			<Navbar />
			<main className="page-shell">
				<section className="page-card reviews-card">
					<span className="reviews-chip">Real Pet Parent Feedback</span>
					<h1>What Families Say About PawCare</h1>
					<p>
						Trusted by hundreds of pet owners for friendly care, clear communication,
						and reliable medical support.
					</p>

					<div className="reviews-summary">
						<div>
							<strong>4.9/5</strong>
							<span>Average Rating</span>
						</div>
						<div>
							<strong>1,300+</strong>
							<span>Verified Reviews</span>
						</div>
						<div>
							<strong>98%</strong>
							<span>Would Recommend</span>
						</div>
					</div>

					<div className="reviews-grid">
						{reviews.map((review) => (
							<article key={review.name} className="review-item">
								<div className="review-rating">{review.rating}</div>
								<p>{review.text}</p>
								<div className="review-meta">
									<strong>{review.name}</strong>
									<span>{review.pet}</span>
								</div>
							</article>
						))}
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
}
