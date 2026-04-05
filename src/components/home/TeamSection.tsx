import Image from "next/image";
import { TEAM } from "@/lib/constants";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TeamSection() {
	return (
		<section className="team" id="team">
			<RevealWrapper>
				<SectionHeader
					tag="Our Specialists"
					title={
						<>
							Meet the Caring Hands
							<br />
							Behind PawCare
						</>
					}
					subtitle="Our diverse team of certified veterinarians and specialists are united by one mission: exceptional care for your pets."
				/>
			</RevealWrapper>

			<div className="team-grid">
				{TEAM.map((member, index) => (
					<RevealWrapper
						key={member.name}
						className="team-card"
						style={{ transitionDelay: `${index * 0.1}s` }}
					>
						<div className={`team-photo ${member.tone === "blue" ? "tc-blue" : "tc-teal"}`}>
							<Image
								src={member.image}
								alt={member.name}
								width={420}
								height={320}
								sizes="(max-width: 900px) 50vw, 25vw"
							/>
						</div>
						<div className="team-info">
							<div className="team-name">{member.name}</div>
							<div className="team-role">{member.role}</div>
							<div className="team-bio">{member.bio}</div>
						</div>
					</RevealWrapper>
				))}
			</div>
		</section>
	);
}
