"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import styles from "./page.module.css";

type Service = {
  id: string;
  name: string;
  title: string;
  description: string;
  category: "wellness" | "dental" | "surgery" | "grooming" | "diagnostic" | "emergency";
  image: string;
  icon: string;
  tag: string;
  price: string;
  tags: string[];
  longCategory: string;
  longDescription: string;
  includes: string[];
};

type PricingRow = {
  icon: string;
  service: string;
  subtitle: string;
  price: string;
  duration: string;
};

const tabs = [
  { key: "all", label: "All Services", icon: "🐾" },
  { key: "wellness", label: "Wellness", icon: "🩺" },
  { key: "dental", label: "Dental", icon: "🦷" },
  { key: "surgery", label: "Surgery", icon: "🏥" },
  { key: "grooming", label: "Grooming", icon: "✂️" },
  { key: "diagnostic", label: "Diagnostics", icon: "🔬" },
  { key: "emergency", label: "Emergency", icon: "🚑" },
] as const;

const services: Service[] = [
  {
    id: "vacc",
    name: "vaccination",
    title: "Vaccination & Immunisation",
    description:
      "Core and lifestyle vaccines tailored to your pet's age, breed, and exposure risk to keep them protected year-round.",
    category: "wellness",
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=900&q=80&fit=crop",
    icon: "💉",
    tag: "Wellness",
    price: "$35",
    tags: ["Core Vaccines", "Rabies", "Bordetella"],
    longCategory: "Wellness · Preventive Care",
    longDescription:
      "Vaccines are the most effective tool to protect your pet from life-threatening diseases. Our veterinarians review history and recommend a customized schedule for both core and lifestyle vaccines.",
    includes: [
      "Core vaccines (Distemper, Parvo, Rabies)",
      "Lifestyle vaccines (Leptospirosis, Bordetella)",
      "Vaccination history review",
      "Digital vaccination certificate",
      "Reminder schedule setup",
      "Post-vaccine monitoring",
    ],
  },
  {
    id: "dental",
    name: "dental cleaning",
    title: "Professional Dental Cleaning",
    description:
      "Ultrasonic scaling, polishing, and full oral assessment performed under anaesthesia for a thorough, stress-free clean.",
    category: "dental",
    image:
      "https://images.unsplash.com/photo-1606425271394-c3ca9aa1fc06?w=900&q=80&fit=crop&crop=center",
    icon: "🦷",
    tag: "Dental",
    price: "$120",
    tags: ["Scaling", "Polishing", "Oral X-ray"],
    longCategory: "Dental · Oral Health",
    longDescription:
      "Dental disease affects 80% of pets over age 3. Our comprehensive dental cleaning removes plaque and tartar, polishes tooth surfaces, and includes complete oral assessment under safe monitored anaesthesia.",
    includes: [
      "Pre-procedure blood work",
      "Full anaesthesia and monitoring",
      "Ultrasonic scaling",
      "Dental polishing",
      "Digital dental X-rays",
      "Post-cleaning oral report",
    ],
  },
  {
    id: "lab",
    name: "lab diagnostics blood test",
    title: "In-House Lab & Blood Tests",
    description:
      "State-of-the-art in-house laboratory delivering fast, accurate results with blood panels, urinalysis, and parasite screening.",
    category: "diagnostic",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=900&q=80&fit=crop",
    icon: "🔬",
    tag: "Diagnostics",
    price: "$80",
    tags: ["Blood Panel", "Urinalysis", "Parasite Screen"],
    longCategory: "Diagnostics · Lab Services",
    longDescription:
      "Our in-house lab means results in minutes, not days. From CBC to parasite screening, we provide detailed diagnostic insight needed to keep your pet healthy.",
    includes: [
      "Complete blood count (CBC)",
      "Biochemistry panel",
      "Urinalysis",
      "Fecal parasite screen",
      "Thyroid function test",
      "Same-visit results review",
    ],
  },
  {
    id: "groom",
    name: "grooming bath haircut nails",
    title: "Full Grooming Service",
    description:
      "Professional bathing, breed-specific haircuts, nail trimming, ear cleaning and coat care by certified groomers.",
    category: "grooming",
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=900&q=80&fit=crop",
    icon: "✂️",
    tag: "Grooming",
    price: "$55",
    tags: ["Bath & Dry", "Haircut", "Nail Trim"],
    longCategory: "Grooming · Cosmetic Care",
    longDescription:
      "Our certified groomers treat every pet with patience and care, using premium pet-safe products and breed-specific techniques so your pet looks and feels their best.",
    includes: [
      "Relaxing bath and blow-dry",
      "Breed-specific haircut",
      "Nail trim and file",
      "Ear cleaning",
      "Teeth brushing",
      "Finishing spray",
    ],
  },
  {
    id: "surgery",
    name: "surgery spay neuter",
    title: "Soft Tissue & Routine Surgery",
    description:
      "Spay, neuter, mass removal and soft tissue procedures in our sterile surgical suite by experienced vets.",
    category: "surgery",
    image:
      "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=900&q=80&fit=crop",
    icon: "🏥",
    tag: "Surgery",
    price: "$180",
    tags: ["Spay/Neuter", "Mass Removal", "Wound Care"],
    longCategory: "Surgery · Soft Tissue",
    longDescription:
      "Our surgical team performs a wide range of soft tissue procedures in a sterile operating suite. Every patient receives personalized care from pre-op through recovery.",
    includes: [
      "Pre-anaesthetic blood work",
      "IV fluids throughout surgery",
      "Sterile surgical environment",
      "Post-op monitoring and pain control",
      "Discharge instructions",
      "Follow-up support",
    ],
  },
  {
    id: "xray",
    name: "x-ray ultrasound imaging",
    title: "Digital X-Ray & Ultrasound",
    description:
      "Advanced digital radiography and ultrasound imaging for fast, precise diagnosis with specialist review.",
    category: "diagnostic",
    image:
      "https://images.unsplash.com/photo-1516069677018-378971e2d685?w=900&q=80&fit=crop",
    icon: "📡",
    tag: "Diagnostics",
    price: "$95",
    tags: ["Digital X-Ray", "Ultrasound", "Same-Day Results"],
    longCategory: "Diagnostics · Imaging",
    longDescription:
      "High-resolution X-rays and real-time ultrasound imaging are reviewed quickly by our specialists for rapid, accurate decisions and treatment planning.",
    includes: [
      "High-resolution digital X-rays",
      "Abdominal and cardiac ultrasound",
      "Specialist same-day review",
      "Digital images shared with you",
      "Written radiology report",
      "Referral support",
    ],
  },
  {
    id: "puppy",
    name: "puppy kitten new pet",
    title: "Puppy & Kitten Starter Care",
    description:
      "Everything your new family member needs: first vaccines, microchip, deworming, prevention and full first check.",
    category: "wellness",
    image:
      "https://images.unsplash.com/photo-1601758003122-53c40e686a19?w=900&q=80&fit=crop",
    icon: "🐶",
    tag: "Wellness",
    price: "$65",
    tags: ["Microchip", "Deworming", "New Pet Pack"],
    longCategory: "Wellness · New Pets",
    longDescription:
      "Welcome your new family member with confidence. This package covers early preventive care and provides a clear care roadmap for the first months.",
    includes: [
      "Full physical examination",
      "First round of core vaccines",
      "Microchip implant and registration",
      "Deworming treatment",
      "Flea and tick prevention plan",
      "Nutrition and care guide",
    ],
  },
  {
    id: "ortho",
    name: "orthopedic bone joint surgery",
    title: "Orthopedic & Joint Surgery",
    description:
      "Specialized bone, joint and ligament surgeries including fracture repair and cruciate procedures.",
    category: "surgery",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80&fit=crop",
    icon: "🦴",
    tag: "Surgery",
    price: "$450",
    tags: ["Fracture Repair", "Cruciate Repair", "Hip Assessment"],
    longCategory: "Surgery · Orthopaedic",
    longDescription:
      "Our specialist orthopedic support helps restore mobility and comfort using modern techniques and post-op recovery planning.",
    includes: [
      "Orthopaedic consultation and X-rays",
      "Specialist surgical planning",
      "Fracture repair options",
      "Cruciate ligament management",
      "Post-op physiotherapy plan",
      "Scheduled follow-up reviews",
    ],
  },
  {
    id: "extract",
    name: "teeth extraction dental surgery",
    title: "Dental Extractions & Oral Surgery",
    description:
      "Pain-free extraction of damaged teeth and advanced oral procedures by our dental specialist team.",
    category: "dental",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=900&q=80&fit=crop",
    icon: "🦷",
    tag: "Dental",
    price: "$150",
    tags: ["Tooth Extraction", "Oral Surgery", "Pain-Free"],
    longCategory: "Dental · Oral Surgery",
    longDescription:
      "Diseased teeth can cause severe pain and infection. We perform pain-controlled extractions and oral surgery with thorough aftercare guidance.",
    includes: [
      "Pre-extraction dental X-rays",
      "Full anaesthesia and monitoring",
      "Single or multiple extractions",
      "Oral tissue procedure as needed",
      "Pain relief and medication plan",
      "Detailed aftercare instructions",
    ],
  },
  {
    id: "emergency",
    name: "emergency critical care trauma",
    title: "Emergency & Critical Care",
    description:
      "Immediate triage and life-saving treatment for trauma, toxin ingestion, breathing issues and urgent conditions.",
    category: "emergency",
    image:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=900&q=80&fit=crop",
    icon: "🚑",
    tag: "Emergency",
    price: "$150+",
    tags: ["24/7", "Urgent Triage", "Critical Care"],
    longCategory: "Emergency · 24/7 Care",
    longDescription:
      "Accidents do not keep office hours. Our emergency team is equipped for immediate assessment, stabilization and critical care when minutes matter.",
    includes: [
      "Immediate triage",
      "Oxygen and fluid support",
      "Emergency diagnostics",
      "Continuous monitoring",
      "Critical care protocols",
      "Urgent family updates",
    ],
  },
];

const pricingRows: PricingRow[] = [
  { icon: "🩺", service: "Wellness Exam", subtitle: "Full head-to-tail check-up", price: "$45", duration: "~30 min" },
  { icon: "💉", service: "Vaccination", subtitle: "Core and lifestyle vaccines", price: "$35", duration: "~20 min" },
  { icon: "🦷", service: "Dental Cleaning", subtitle: "Ultrasonic scale and polish", price: "$120", duration: "~60 min" },
  { icon: "✂️", service: "Full Grooming", subtitle: "Bath, cut and nail trim", price: "$55", duration: "~90 min" },
  { icon: "🔬", service: "Blood Panel and Lab", subtitle: "Full in-house diagnostics", price: "$80", duration: "~45 min" },
  { icon: "📡", service: "X-Ray and Ultrasound", subtitle: "Digital imaging same-day", price: "$95", duration: "~40 min" },
  { icon: "🏥", service: "Soft Tissue Surgery", subtitle: "Spay, neuter, mass removal", price: "$180+", duration: "~2 hrs" },
  { icon: "🚑", service: "Emergency Visit", subtitle: "24/7 critical care", price: "$150+", duration: "As needed" },
];

const faqItems = [
  {
    q: "Do I need to fast my pet before a wellness exam?",
    a: "For a standard wellness exam, fasting is not required. If blood work or anaesthesia is planned, fasting for 8-12 hours is usually recommended.",
  },
  {
    q: "How long does a grooming appointment take?",
    a: "Grooming usually takes 60-120 minutes depending on breed, coat condition, and pet size.",
  },
  {
    q: "What vaccinations does my puppy need?",
    a: "Puppies typically receive core vaccines from 6-8 weeks onward. We tailor a schedule for your pet's age and lifestyle.",
  },
  {
    q: "How soon can I get a same-day appointment?",
    a: "For urgent cases, call us directly. We reserve slots for same-day urgent visits whenever possible.",
  },
  {
    q: "Is dental cleaning safe for older dogs?",
    a: "Yes. We run pre-anaesthetic checks and monitor closely throughout the procedure, with extra care for senior pets.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash, major credit/debit cards, and mobile payments. Payment is made at the clinic after your visit.",
  },
];

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["key"]>("all");
  const [search, setSearch] = useState("");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    if (!selectedService) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };

    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEsc);
    };
  }, [selectedService]);

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesTab = activeTab === "all" || service.category === activeTab;
      const q = search.trim().toLowerCase();
      const haystack = `${service.title} ${service.description} ${service.name} ${service.tags.join(" ")}`.toLowerCase();
      const matchesSearch = q === "" || haystack.includes(q);
      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  const counts = useMemo(() => {
    return {
      all: services.length,
      wellness: services.filter((s) => s.category === "wellness").length,
      dental: services.filter((s) => s.category === "dental").length,
      surgery: services.filter((s) => s.category === "surgery").length,
      grooming: services.filter((s) => s.category === "grooming").length,
      diagnostic: services.filter((s) => s.category === "diagnostic").length,
      emergency: services.filter((s) => s.category === "emergency").length,
    };
  }, []);

  const featured = services.find((s) => s.id === "vacc") ?? services[0];

  return (
    <>
      <Navbar />

      <main>
        <section className={styles.hero}>
          <div className={styles.heroBg}>
            <Image
              src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=1400&q=80&fit=crop"
              alt="Vet clinic"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className={styles.heroMesh} />

          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <div className={styles.heroBreadcrumb}>
                <Link href="/">Home</Link>
                <span>›</span>
                <span className={styles.heroCurrent}>Services</span>
              </div>
              <h1>
                Expert Care for
                <br />
                Every Pet, Every <em>Need</em>
              </h1>
              <p>
                From routine wellness check-ups to advanced surgical care, we offer a full
                spectrum of veterinary services under one roof, delivered with warmth and expertise.
              </p>

              <div className={styles.heroSearch}>
                <input
                  type="text"
                  value={search}
                  placeholder="🔍 Search services — e.g. dental, grooming..."
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setActiveTab("all");
                  }}
                />
                <button type="button">→</button>
              </div>
            </div>

            <div className={styles.heroStatsRight}>
              <div className={styles.hsrCard}>
                <div className={styles.hsrIcon}>🩺</div>
                <div className={styles.hsrText}>
                  <h3>12+</h3>
                  <p>Services Offered</p>
                </div>
              </div>
              <div className={styles.hsrCard}>
                <div className={styles.hsrIcon}>👨‍⚕️</div>
                <div className={styles.hsrText}>
                  <h3>4</h3>
                  <p>Specialist Vets</p>
                </div>
              </div>
              <div className={styles.hsrCard}>
                <div className={styles.hsrIcon}>🚑</div>
                <div className={styles.hsrText}>
                  <h3>24/7</h3>
                  <p>Emergency Ready</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.filterSection}>
          <div className={styles.filterInner}>
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`${styles.filterTab} ${activeTab === tab.key ? styles.active : ""}`.trim()}
                onClick={() => setActiveTab(tab.key)}
              >
                <span className={styles.tabIcon}>{tab.icon}</span>
                {tab.label}
                <span className={styles.tabCount}>{counts[tab.key]}</span>
              </button>
            ))}
          </div>
        </section>

        <div className={styles.pageBody}>
          <RevealWrapper className={styles.featuredSection}>
            <div className={styles.featuredLabel}>★ Most Popular Service</div>
            <article className={styles.featuredCard}>
              <div className={styles.fcImage}>
                <Image src={featured.image} alt={featured.title} fill sizes="(max-width: 1000px) 100vw, 50vw" />
                <div className={styles.fcImageBadge}>🩺 Wellness Exam</div>
              </div>
              <div className={styles.fcContent}>
                <div className={styles.fcCategory}>Preventive Care · Most Booked</div>
                <h2>Comprehensive Wellness Examination</h2>
                <p>
                  Our signature head-to-tail health check is the cornerstone of your pet&apos;s long-term wellbeing.
                  We perform a thorough physical assessment, review vaccination history, and create a personalized care plan.
                </p>
                <div className={styles.fcIncludes}>
                  {[
                    "Full physical examination",
                    "Vaccination review and recommendations",
                    "Parasite screening and prevention plan",
                    "Personalized nutrition advice",
                    "Written health summary report",
                  ].map((item) => (
                    <div className={styles.fci} key={item}>
                      {item}
                    </div>
                  ))}
                </div>

                <div className={styles.fcFooter}>
                  <div className={styles.fcPrice}>
                    <span className={styles.from}>Starting From</span>
                    <span className={styles.amount}>$45</span>
                    <span className={styles.note}>~30 min · All breeds and ages</span>
                  </div>
                  <Link href="/book" className={styles.fcBtn}>
                    📅 Book Now →
                  </Link>
                </div>
              </div>
            </article>
          </RevealWrapper>

          <div className={styles.sectionHeading}>
            <h2>All Services</h2>
            <Link href="/book">View Availability →</Link>
          </div>

          <div className={styles.servicesGrid}>
            {filteredServices.map((service) => (
              <RevealWrapper
                key={service.id}
                className={styles.svcCard}
                style={{ transitionDelay: "0.04s" }}
              >
                <button
                  type="button"
                  className={styles.svcCardButton}
                  onClick={() => setSelectedService(service)}
                >
                  <div className={styles.svcImg}>
                    <Image src={service.image} alt={service.title} fill sizes="(max-width: 1000px) 100vw, 33vw" />
                    <div className={styles.svcImgOverlay} />
                    <div className={styles.svcImgTag}>{service.tag}</div>
                    <div className={styles.svcImgIcon}>{service.icon}</div>
                  </div>
                  <div className={styles.svcBody}>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className={styles.svcTags}>
                      {service.tags.map((tag) => (
                        <span className={styles.svcTag} key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className={styles.svcFooter}>
                      <div className={styles.svcPriceTag}>
                        <span className={styles.sptFrom}>From</span>
                        <span className={styles.sptAmount}>{service.price}</span>
                      </div>
                      <span className={styles.svcBookBtn}>Book →</span>
                    </div>
                  </div>
                </button>
              </RevealWrapper>
            ))}
          </div>

          <RevealWrapper className={styles.bannerCard}>
            <div className={styles.bannerBg}>
              <Image
                src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=1200&q=80&fit=crop"
                alt="Emergency care"
                fill
                sizes="100vw"
              />
            </div>
            <div className={styles.bannerContent}>
              <div className={styles.bannerBadge}>
                <span className={styles.bbl} /> Available 24 Hours · 7 Days
              </div>
              <h2>Emergency & Critical Care</h2>
              <p>
                Accidents do not keep office hours. Our emergency team is on call around the clock and fully equipped for urgent care.
              </p>
              <div className={styles.bannerActions}>
                <a href="tel:+15559990000" className={styles.btnWhite}>
                  🚑 Call Emergency Line
                </a>
                <Link href="/book" className={styles.btnGhost}>
                  Book Urgent Visit →
                </Link>
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper className={styles.processSection}>
            <div className={styles.processHeader}>
              <span className={styles.tag}>Simple Process</span>
              <h2>From Booking to Better — In 4 Easy Steps</h2>
            </div>
            <div className={styles.processTrack}>
              {[
                ["📱", "Book Online", "Choose service, doctor, date and time in under 2 minutes."],
                ["✉️", "Get Confirmed", "Receive instant confirmation with your appointment reference."],
                ["🏥", "Visit the Clinic", "Arrive at your scheduled time and meet our care team."],
                ["❤️", "Happy & Healthy", "Leave with a report, care plan and reminders."],
              ].map(([icon, title, text], index) => (
                <div className={styles.processStep} key={title}>
                  <div className={styles.psCircle}>
                    <span>{icon}</span>
                    <div className={styles.psNum}>{index + 1}</div>
                  </div>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </RevealWrapper>

          <RevealWrapper className={styles.pricingSection}>
            <div className={styles.pricingHeader}>
              <span className={styles.tag}>Transparent Pricing</span>
              <h2>Clear, Honest Service Prices</h2>
              <p>No hidden fees. All prices include consultation.</p>
            </div>
            <div className={styles.pricingTable}>
              <div className={styles.ptHeader}>
                <span>Service</span>
                <span>Price</span>
                <span>Duration</span>
                <span>Action</span>
              </div>

              {pricingRows.map((row) => (
                <div className={styles.ptRow} key={row.service}>
                  <div className={styles.ptService}>
                    <div className={styles.ptIcon}>{row.icon}</div>
                    <div>
                      <h4>{row.service}</h4>
                      <p>{row.subtitle}</p>
                    </div>
                  </div>
                  <div className={styles.ptPrice}>{row.price}</div>
                  <div className={styles.ptDuration}>{row.duration}</div>
                  <Link href="/book" className={styles.ptBook}>
                    Book →
                  </Link>
                </div>
              ))}
            </div>
          </RevealWrapper>

          <RevealWrapper className={styles.faqSection}>
            <div className={styles.pricingHeader}>
              <span className={styles.tag}>Common Questions</span>
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className={styles.faqGrid}>
              {faqItems.map((item, index) => {
                const open = activeFaq === index;
                return (
                  <div
                    key={item.q}
                    className={`${styles.faqItem} ${open ? styles.open : ""}`.trim()}
                  >
                    <button
                      type="button"
                      className={styles.faqQ}
                      onClick={() => setActiveFaq(open ? null : index)}
                    >
                      <h4>{item.q}</h4>
                      <span className={styles.faqToggle}>+</span>
                    </button>
                    <div className={styles.faqA}>{item.a}</div>
                  </div>
                );
              })}
            </div>
          </RevealWrapper>

          <RevealWrapper className={styles.ctaBottom}>
            <div className={styles.ctaBottomText}>
              <h2>Ready to Book Your Pet&apos;s Next Visit?</h2>
              <p>
                Join over 8,000 happy pet families who trust PawCare for all veterinary needs.
                Book online in under 2 minutes or call us anytime.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Link href="/book" className={styles.fcBtn}>
                📅 Book Appointment →
              </Link>
              <a href="tel:+15551234567" className={styles.btnGhost}>
                📞 Call Us
              </a>
            </div>
          </RevealWrapper>
        </div>
      </main>

      <Footer />

      <div
        className={`${styles.modalOverlay} ${selectedService ? styles.open : ""}`.trim()}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelectedService(null);
          }
        }}
      >
        <div className={styles.modal}>
          {selectedService ? (
            <>
              <div className={styles.modalImg}>
                <Image
                  src={selectedService.image}
                  alt={selectedService.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 700px"
                />
                <div className={styles.modalImgOverlay} />
                <button
                  type="button"
                  className={styles.modalClose}
                  onClick={() => setSelectedService(null)}
                >
                  ✕
                </button>
              </div>

              <div className={styles.modalBody}>
                <div className={styles.modalCategory}>{selectedService.longCategory}</div>
                <h2>{selectedService.title}</h2>
                <p>{selectedService.longDescription}</p>

                <div className={styles.modalIncludes}>
                  <h4>What&apos;s Included</h4>
                  <div className={styles.miList}>
                    {selectedService.includes.map((item) => (
                      <div className={styles.miItem} key={item}>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.modalFooter}>
                  <div className={styles.modalPrice}>
                    <div className={styles.from}>Starting From</div>
                    <div className={styles.amount}>{selectedService.price}</div>
                  </div>
                  <Link href="/book" className={styles.fcBtn}>
                    📅 Book This Service →
                  </Link>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
