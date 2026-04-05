import { TRUST_ITEMS } from "@/lib/constants";

export function TrustBar() {
	return (
		<div className="trust-bar">
			{TRUST_ITEMS.map((item) => (
				<div key={item.label} className="trust-item">
					<span className="trust-item-mark">{item.icon}</span>
					{item.label}
				</div>
			))}
		</div>
	);
}
