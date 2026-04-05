export type NavLink = {
	label: string;
	href: string;
};

export type Stat = {
	value: string;
	label: string;
};

export type FloatCardItem = {
	id: string;
	icon: string;
	title: string;
	subtitle: string;
	tone: "blue" | "teal";
	positionClass: string;
	delayClass?: string;
};

export type TrustItem = {
	icon: string;
	label: string;
};

export type ServiceItem = {
	icon: string;
	title: string;
	description: string;
};

export type WhyItem = {
	icon: string;
	title: string;
	description: string;
};

export type TeamMember = {
	name: string;
	role: string;
	bio: string;
	image: string;
	tone: "blue" | "teal";
};

export type Testimonial = {
	quote: string;
	name: string;
	petLabel: string;
	avatarInitial: string;
};

export type FooterColumn = {
	title: string;
	links: string[];
};

export type PhotoStripItem = {
	image: string;
	alt: string;
	flex: number;
};
