type SectionHeaderProps = {
	tag: string;
	title: React.ReactNode;
	subtitle?: string;
	align?: "center" | "left";
};

export function SectionHeader({
	tag,
	title,
	subtitle,
	align = "center",
}: SectionHeaderProps) {
	return (
		<div className="section-header">
			<span className="section-tag">{tag}</span>
			<h2 className="section-title" style={{ textAlign: align }}>
				{title}
			</h2>
			{subtitle ? <p className="section-sub">{subtitle}</p> : null}
		</div>
	);
}
