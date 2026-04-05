import type { FloatCardItem } from "@/types";

type FloatCardProps = {
	card: FloatCardItem;
};

export function FloatCard({ card }: FloatCardProps) {
	return (
		<div className={`float-card ${card.positionClass} ${card.delayClass ?? ""}`}>
			<div className={`fc-icon ${card.tone}`}>{card.icon}</div>
			<div className="fc-text">
				<span className="fc-title">{card.title}</span>
				<span className="fc-sub">{card.subtitle}</span>
			</div>
		</div>
	);
}
