import type {
	FloatCardItem,
	FooterColumn,
	NavLink,
	PhotoStripItem,
	ServiceItem,
	Stat,
	TeamMember,
	Testimonial,
	TrustItem,
	WhyItem,
} from "@/types";

export const NAV_LINKS: NavLink[] = [
	{ label: "Services", href: "/services" },
	{ label: "Our Team", href: "/team" },
	{ label: "Reviews", href: "/reviews" },
	{ label: "Contact", href: "/contact" },
	{ label: "About Us", href: "/about" },
];

export const HERO_STATS: Stat[] = [
	{ value: "15+", label: "Years Experience" },
	{ value: "8K+", label: "Pets Treated" },
	{ value: "4.9", label: "Avg. Rating" },
];

export const HERO_FLOAT_CARDS: FloatCardItem[] = [
	{
		id: "vaccination",
		icon: "💉",
		title: "Vaccination Done",
		subtitle: "Max - Golden Retriever",
		tone: "blue",
		positionClass: "fc-1",
	},
	{
		id: "emergency",
		icon: "🏥",
		title: "24/7 Emergency",
		subtitle: "Always available",
		tone: "teal",
		positionClass: "fc-2",
		delayClass: "delay-1",
	},
	{
		id: "certified",
		icon: "✅",
		title: "Certified Vets",
		subtitle: "Board Certified",
		tone: "blue",
		positionClass: "fc-3",
		delayClass: "delay-2",
	},
];

export const TRUST_ITEMS: TrustItem[] = [
	{ icon: "🏆", label: "AVMA Certified Clinic" },
	{ icon: "⚡", label: "Same-Day Appointments" },
	{ icon: "🔬", label: "In-House Lab and Diagnostics" },
	{ icon: "🚑", label: "24/7 Emergency Care" },
	{ icon: "💊", label: "Full Pharmacy On-Site" },
];

export const SERVICES: ServiceItem[] = [
	{
		icon: "💉",
		title: "Vaccinations and Prevention",
		description:
			"Protect your pet with timely vaccinations and preventive plans tailored to age and lifestyle.",
	},
	{
		icon: "🔬",
		title: "Diagnostics and Lab Tests",
		description:
			"In-house diagnostics including blood panels, urinalysis, X-rays, and ultrasound for fast results.",
	},
	{
		icon: "🏥",
		title: "Surgery and Procedures",
		description:
			"Experienced surgical team handling soft tissue, orthopedic, and routine procedures safely.",
	},
	{
		icon: "🦷",
		title: "Dental Care",
		description:
			"Professional dental cleaning, extraction, and oral assessments for lifelong oral wellness.",
	},
	{
		icon: "✂️",
		title: "Grooming Services",
		description:
			"Professional bathing, coat care, nail trimming, and styling by trained pet groomers.",
	},
	{
		icon: "🚑",
		title: "Emergency and Critical Care",
		description:
			"Rapid emergency response and critical care support when every minute matters.",
	},
];

export const PHOTO_STRIP: PhotoStripItem[] = [
	{
		image:
			"https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=900&q=75&fit=crop",
		alt: "Happy dog",
		flex: 1.2,
	},
	{
		image:
			"https://media.istockphoto.com/id/1294792706/photo/image-of-male-doctor-veterinarian-with-stethoscope-is-holding-cute-grey-cat-on-hands-at-vet.jpg?s=612x612&w=0&k=20&c=mFB3kuak_vs35kZEmb2cL6ddRoQiU_QvQsmcCYOGiKA=",
		alt: "Cat at vet",
		flex: 1,
	},
	{
		image:
			"https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=900&q=75&fit=crop",
		alt: "Vet with dog",
		flex: 1.3,
	},
	{
		image:
			"https://images.unsplash.com/photo-1601758003122-53c40e686a19?w=900&q=75&fit=crop",
		alt: "Puppy closeup",
		flex: 1,
	},
	{
		image:
			"https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900&q=75&fit=crop",
		alt: "Cat portrait",
		flex: 0.8,
	},
];

export const WHY_ITEMS: WhyItem[] = [
	{
		icon: "❤️",
		title: "Compassionate Care First",
		description:
			"We treat every animal as our own and follow fear-free, low-stress handling practices.",
	},
	{
		icon: "🎓",
		title: "Expert and Certified Veterinarians",
		description:
			"Our vets hold advanced certifications and continuously train on the latest standards.",
	},
	{
		icon: "💡",
		title: "Modern Technology and Equipment",
		description:
			"Digital imaging and in-house labs support faster and more accurate diagnostics.",
	},
	{
		icon: "📱",
		title: "Easy Online Booking and Reminders",
		description:
			"Book quickly and receive automated reminders to stay on top of your pet care schedule.",
	},
];

export const TEAM: TeamMember[] = [
	{
		name: "Dr. James Hartley",
		role: "Chief Veterinarian",
		bio: "15+ years specializing in small animals and internal medicine. AVMA board certified.",
		image:
			"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=640&q=80&fit=crop&crop=face",
		tone: "blue",
	},
	{
		name: "Dr. Sarah Chen",
		role: "Surgical Specialist",
		bio: "Expert in soft tissue and orthopedic surgery with a calm, pet-first approach.",
		image:
			"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=640&q=80&fit=crop&crop=face",
		tone: "teal",
	},
	{
		name: "Dr. Marcus Reid",
		role: "Dental and Oral Health",
		bio: "Focused on pain-free dental treatment and oral wellness for all companion pets.",
		image:
			"https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=640&q=80&fit=crop&crop=face",
		tone: "blue",
	},
	{
		name: "Dr. Priya Nair",
		role: "Emergency and Critical Care",
		bio: "Always on call and ready for urgent care with precision, empathy, and speed.",
		image:
			"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=640&q=80&fit=crop&crop=face",
		tone: "teal",
	},
];

export const TESTIMONIALS: Testimonial[] = [
	{
		quote:
			"PawCare saved my dog's life during an emergency. The team was fast, calm, and incredibly kind.",
		name: "Emily Watson",
		petLabel: "Bella's Mom",
		avatarInitial: "👩",
	},
	{
		quote:
			"The surgery and follow-up were outstanding. Booking and reminders made the whole process easy.",
		name: "Michael Torres",
		petLabel: "Oliver's Dad",
		avatarInitial: "👨",
	},
	{
		quote:
			"The clinic is clean, warm, and professional. Their fear-free approach made a huge difference.",
		name: "Aisha Mahmoud",
		petLabel: "Cotton's Mom",
		avatarInitial: "👩",
	},
];

export const FOOTER_COLUMNS: FooterColumn[] = [
	{
		title: "Services",
		links: [
			"Vaccinations",
			"Diagnostics",
			"Surgery",
			"Dental Care",
			"Grooming",
			"Emergency",
		],
	},
	{
		title: "Clinic",
		links: ["About Us", "Our Team", "Gallery", "Blog", "Careers"],
	},
	{
		title: "Contact",
		links: [
			"📍 123 Paw Street, City",
			"📞 +1 (555) 123-4567",
			"✉️ hello@pawcare.com",
			"🕐 Mon-Sat 8am-8pm",
			"🚑 24/7 Emergency Line",
		],
	},
];
