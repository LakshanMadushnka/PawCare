import Link from "next/link";
import { FOOTER_COLUMNS } from "@/lib/constants";

export function Footer() {
	return (
		<footer id="contact" className="site-footer">
			<div className="footer-grid">
				<div className="footer-brand">
					<Link href="#" className="logo">
						<span className="logo-icon">🐾</span>
						PawCare
					</Link>
					<p>
						Compassionate, world-class veterinary care for every kind of pet.
						Your family member deserves the very best.
					</p>
				</div>

				{FOOTER_COLUMNS.map((column) => (
					<div className="footer-col" key={column.title}>
						<h4>{column.title}</h4>
						<ul>
							{column.links.map((item) => (
								<li key={item}>
									<Link href="#">{item}</Link>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>

			<div className="footer-bottom">
				<span>© 2026 PawCare Veterinary Clinic. All rights reserved.</span>
				<div className="footer-policy">
					<Link href="#">Privacy Policy</Link>
					<Link href="#">Terms of Service</Link>
				</div>
			</div>
		</footer>
	);
}
