"use client";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useEffect, useRef, useState } from "react";

// ── Types ──
interface Doctor {
  photo: string;
  role: string;
  name: string;
  qual: string;
  rating: string;
  stats: { num: string; lbl: string }[];
  about: string;
  specs: string[];
  edu: { icon: string; title: string; sub: string }[];
}

// ── Data ──
const doctors: Record<string, Doctor> = {
  hartley: {
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&q=80&fit=crop&crop=top",
    role: "⭐ Chief Veterinarian · Founder",
    name: "Dr. James Hartley",
    qual: "BVMS, MRCVS · American Veterinary Medical Association",
    rating: "4.9 / 5.0 · 520 Patient Reviews",
    stats: [
      { num: "15+", lbl: "Years Exp." },
      { num: "8,200+", lbl: "Pets Treated" },
      { num: "4.9★", lbl: "Avg. Rating" },
      { num: "3", lbl: "Publications" },
    ],
    about:
      "Dr. James Hartley founded PawCare with a single vision — to create a veterinary clinic where every pet is treated as family. Graduating top of his class from the Royal Veterinary College, London, he went on to complete advanced training in small animal internal medicine and emergency care at the University of Edinburgh. His warmth, patience and clinical precision have made him the most-requested vet at PawCare. When not at the clinic, James volunteers at local animal shelters and is an avid birdwatcher.",
    specs: ["Internal Medicine", "Preventive Care", "Emergency Medicine", "Geriatric Pet Care", "Exotic Animals", "Nutrition Counselling"],
    edu: [
      { icon: "🎓", title: "BVMS — Royal Veterinary College, London", sub: "Bachelor of Veterinary Medicine & Surgery · 2008" },
      { icon: "🏅", title: "MRCVS Certification", sub: "Member of the Royal College of Veterinary Surgeons · 2009" },
      { icon: "📚", title: "Advanced Internal Medicine Fellowship", sub: "University of Edinburgh Veterinary School · 2011" },
      { icon: "🏆", title: "AVMA Distinguished Practitioner Award", sub: "American Veterinary Medical Association · 2022" },
    ],
  },
  sarah: {
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700&q=80&fit=crop&crop=top",
    role: "🏥 Surgical Specialist",
    name: "Dr. Sarah Chen",
    qual: "DVM, DACVS · Board Certified Surgeon",
    rating: "4.8 / 5.0 · 312 Patient Reviews",
    stats: [
      { num: "12", lbl: "Years Exp." },
      { num: "2,100+", lbl: "Surgeries" },
      { num: "4.8★", lbl: "Rating" },
      { num: "Cornell", lbl: "Trained" },
    ],
    about:
      "Dr. Sarah Chen is one of the most sought-after veterinary surgeons in the region. After completing her DVM at Cornell University — consistently ranked among the world's best vet schools — she pursued a surgical residency and achieved DACVS board certification. She performs hundreds of complex procedures each year, from oncological resections to intricate orthopaedic repairs, with outcomes that consistently exceed national benchmarks.",
    specs: ["Soft Tissue Surgery", "Orthopaedic Surgery", "Oncological Surgery", "Laparoscopy", "Wound Management"],
    edu: [
      { icon: "🎓", title: "DVM — Cornell University College of Veterinary Medicine", sub: "Doctor of Veterinary Medicine · 2012" },
      { icon: "🏅", title: "DACVS — Diplomate, American College of Veterinary Surgeons", sub: "Board Certification · 2016" },
      { icon: "📚", title: "Surgical Residency", sub: "University of California Davis · 2014–2016" },
    ],
  },
  marcus: {
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=700&q=80&fit=crop&crop=top",
    role: "🦷 Dental Specialist",
    name: "Dr. Marcus Reid",
    qual: "DVM, DAVDC · Board Certified Dental Specialist",
    rating: "4.9 / 5.0 · 284 Patient Reviews",
    stats: [
      { num: "10", lbl: "Years Exp." },
      { num: "4,500+", lbl: "Dental Procedures" },
      { num: "4.9★", lbl: "Rating" },
      { num: "1", lbl: "Patent Held" },
    ],
    about:
      "Dr. Marcus Reid is the region's foremost authority on veterinary dentistry. He has pioneered several pain-free extraction techniques now adopted across the country, and holds a patent for a specialised dental instrument for small-mouthed breeds. His practice philosophy is simple: oral health is whole-body health, and no animal should suffer from preventable dental disease.",
    specs: ["Dental Cleaning & Scaling", "Tooth Extraction", "Root Canal", "Oral Tumour Removal", "Endodontics", "Dental Radiology"],
    edu: [
      { icon: "🎓", title: "DVM — Colorado State University", sub: "Doctor of Veterinary Medicine · 2014" },
      { icon: "🏅", title: "DAVDC Certification", sub: "Diplomate, American Veterinary Dental College · 2018" },
      { icon: "🔬", title: "Fellowship — Oral Research", sub: "Tufts University Cummings School · 2017" },
    ],
  },
  priya: {
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700&q=80&fit=crop&crop=top",
    role: "🚑 Emergency & Critical Care",
    name: "Dr. Priya Nair",
    qual: "DVM, DACVECC · Critical Care Specialist",
    rating: "5.0 / 5.0 · 198 Patient Reviews",
    stats: [
      { num: "10", lbl: "Years Exp." },
      { num: "3,000+", lbl: "Emergency Cases" },
      { num: "5.0★", lbl: "Rating" },
      { num: "24/7", lbl: "Available" },
    ],
    about:
      "Dr. Priya Nair is PawCare's emergency medicine and critical care specialist. With a decade of experience in high-pressure ICU environments, Priya has handled everything from severe trauma to complex toxicological emergencies. Her colleagues describe her as unshakeable under pressure, and her patients' owners consistently praise her compassionate communication during the most stressful moments.",
    specs: ["Emergency Medicine", "Intensive Care", "Toxicology", "Trauma Management", "Respiratory Emergencies", "Shock Management"],
    edu: [
      { icon: "🎓", title: "DVM — University of Florida", sub: "Doctor of Veterinary Medicine · 2014" },
      { icon: "🏅", title: "DACVECC — American College of Veterinary Emergency & Critical Care", sub: "Board Certification · 2018" },
      { icon: "📚", title: "Critical Care Residency", sub: "NC State University Veterinary Hospital · 2015–2018" },
    ],
  },
  lena: {
    photo: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=700&q=80&fit=crop&crop=top",
    role: "🔬 Diagnostics & Imaging",
    name: "Dr. Lena Park",
    qual: "DVM, DACVR · Diagnostic Imaging Specialist",
    rating: "4.9 / 5.0 · 156 Patient Reviews",
    stats: [
      { num: "8", lbl: "Years Exp." },
      { num: "5,000+", lbl: "Imaging Studies" },
      { num: "4.9★", lbl: "Rating" },
      { num: "Same-Day", lbl: "Results" },
    ],
    about:
      "Dr. Lena Park's extraordinary attention to detail makes her the diagnostic backbone of PawCare. Specialising in digital radiography and ultrasonography, she ensures every imaging study is reviewed with meticulous precision. Her rapid, accurate interpretations often make the difference between a straightforward treatment and a delayed diagnosis.",
    specs: ["Digital Radiography", "Abdominal Ultrasound", "Cardiac Ultrasound", "CT Scan Interpretation", "Internal Medicine", "Oncology Imaging"],
    edu: [
      { icon: "🎓", title: "DVM — Kansas State University", sub: "Doctor of Veterinary Medicine · 2016" },
      { icon: "🏅", title: "DACVR — American College of Veterinary Radiology", sub: "Board Certification · 2020" },
      { icon: "📚", title: "Radiology Residency", sub: "University of Wisconsin-Madison · 2018–2020" },
    ],
  },
  omar: {
    photo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=700&q=80&fit=crop&crop=top",
    role: "🦴 Orthopaedic Surgeon",
    name: "Dr. Omar Hassan",
    qual: "DVM, DACVS-SA · Orthopaedic Surgeon",
    rating: "4.8 / 5.0 · 201 Patient Reviews",
    stats: [
      { num: "9", lbl: "Years Exp." },
      { num: "800+", lbl: "Ortho Surgeries" },
      { num: "4.8★", lbl: "Rating" },
      { num: "TPLO", lbl: "Expert" },
    ],
    about:
      "Dr. Omar Hassan is one of the few veterinary surgeons in the region with a dual specialisation in both soft tissue and orthopaedic surgery. Renowned particularly for TPLO (Tibial Plateau Levelling Osteotomy) procedures and complex spinal surgeries, his outcomes regularly surpass national benchmarks. He is deeply committed to post-operative rehabilitation guidance to ensure the best long-term recovery for his patients.",
    specs: ["TPLO Surgery", "Fracture Repair", "Spinal Surgery", "Hip Replacement", "Cruciate Ligament Repair", "Arthroscopy"],
    edu: [
      { icon: "🎓", title: "DVM — Purdue University", sub: "Doctor of Veterinary Medicine · 2015" },
      { icon: "🏅", title: "DACVS-SA — American College of Veterinary Surgeons", sub: "Small Animal Surgical Specialty · 2019" },
      { icon: "📚", title: "Orthopaedic Surgery Residency", sub: "Ohio State University Veterinary Medical Center · 2016–2019" },
    ],
  },
  amy: {
    photo: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=700&q=80&fit=crop&crop=top",
    role: "🐶 Wellness & New Pets",
    name: "Dr. Amy Torres",
    qual: "DVM · Preventive Care & New Pet Specialist",
    rating: "4.9 / 5.0 · 340 Patient Reviews",
    stats: [
      { num: "7", lbl: "Years Exp." },
      { num: "1,800+", lbl: "New Pet Visits" },
      { num: "4.9★", lbl: "Rating" },
      { num: "Fear-Free", lbl: "Certified" },
    ],
    about:
      "Dr. Amy Torres has a remarkable gift — she can calm even the most anxious animal within minutes. Certified in Fear Free veterinary practice, she has transformed hundreds of pets from dreading vet visits to being enthusiastic participants. Her specialty in puppy and kitten care, combined with exceptional client education skills, makes her the first choice for new pet owners.",
    specs: ["Puppy & Kitten Care", "Fear-Free Handling", "Vaccination Protocols", "Behaviour Counselling", "Nutrition Planning", "Preventive Medicine"],
    edu: [
      { icon: "🎓", title: "DVM — University of Minnesota", sub: "Doctor of Veterinary Medicine · 2017" },
      { icon: "🏅", title: "Fear Free Certification", sub: "Fear Free Veterinary · 2018" },
      { icon: "📚", title: "Puppy Health & Behaviour Certificate", sub: "International Association of Animal Behaviour Consultants · 2019" },
    ],
  },
};

// ── Team cards data ──
const teamCards = [
  {
    id: "sarah",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80&fit=crop&crop=top",
    name: "Dr. Sarah Chen",
    role: "🏥 Surgical Specialist",
    qual: "DVM, DACVS · Board Certified Surgeon",
    desc: "Renowned for her precision and compassion in complex soft tissue and orthopaedic surgeries. Trained at Cornell University College of Veterinary Medicine.",
    tags: ["Soft Tissue Surgery", "Orthopaedics", "Oncology"],
    rating: "4.8",
    reviews: "312",
    avail: true,
    availText: "Available Today",
    dataRole: "surgeon",
    delay: "delay-1",
  },
  {
    id: "marcus",
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80&fit=crop&crop=top",
    name: "Dr. Marcus Reid",
    role: "🦷 Dental Specialist",
    qual: "DVM, DAVDC · Board Certified Dentist",
    desc: "The region's leading veterinary dental specialist. Dr. Reid has pioneered pain-free oral health procedures adopted by clinics across the country.",
    tags: ["Dental Surgery", "Oral Oncology", "Endodontics"],
    rating: "4.9",
    reviews: "284",
    avail: true,
    availText: "Available Today",
    dataRole: "vet",
    delay: "delay-2",
  },
  {
    id: "priya",
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80&fit=crop&crop=top",
    name: "Dr. Priya Nair",
    role: "🚑 Emergency & Critical Care",
    qual: "DVM, DACVECC · Critical Care Specialist",
    desc: "Your pet's guardian angel around the clock. Dr. Nair leads our emergency team with calm authority, having handled thousands of critical cases over 10 years.",
    tags: ["Emergency Medicine", "Intensive Care", "Trauma"],
    rating: "5.0",
    reviews: "198",
    avail: false,
    availText: "On Call 24/7",
    dataRole: "vet",
    delay: "delay-3",
  },
  {
    id: "lena",
    photo: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=600&q=80&fit=crop&crop=top",
    name: "Dr. Lena Park",
    role: "🔬 Diagnostics & Imaging",
    qual: "DVM, DACVR · Diagnostic Imaging Specialist",
    desc: "Expert in advanced diagnostic imaging and internal medicine. Dr. Park's meticulous approach ensures no health issue goes undetected.",
    tags: ["Radiology", "Ultrasound", "Internal Medicine"],
    rating: "4.9",
    reviews: "156",
    avail: true,
    availText: "Available Today",
    dataRole: "vet",
    delay: "delay-1",
  },
  {
    id: "omar",
    photo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80&fit=crop&crop=top",
    name: "Dr. Omar Hassan",
    role: "🦴 Orthopaedic Surgeon",
    qual: "DVM, DACVS-SA · Orthopaedic Surgeon",
    desc: "Specialising in bone, joint and neurological surgeries. Dr. Hassan is particularly renowned for TPLO procedures and spinal disc surgeries.",
    tags: ["TPLO Surgery", "Spinal Surgery", "Fracture Repair"],
    rating: "4.8",
    reviews: "201",
    avail: true,
    availText: "Available Today",
    dataRole: "surgeon",
    delay: "delay-2",
  },
  {
    id: "amy",
    photo: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=600&q=80&fit=crop&crop=top",
    name: "Dr. Amy Torres",
    role: "🐶 Wellness & New Pets",
    qual: "DVM · Preventive Care & New Pet Specialist",
    desc: "Dr. Torres has a special gift with anxious pets and first-time pet parents. Her calm, fear-free approach makes every visit a positive experience.",
    tags: ["Puppy & Kitten Care", "Fear-Free", "Wellness Plans"],
    rating: "4.9",
    reviews: "340",
    avail: true,
    availText: "Available Today",
    dataRole: "vet",
    delay: "delay-3",
  },
];

const supportCards = [
  {
    photo: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=400&q=80&fit=crop&crop=top",
    name: "Emma Clarke",
    role: "💊 Head Vet Nurse",
    desc: "10 years of patient care. Emma coordinates the nursing team and ensures every animal's comfort during treatment.",
    dataRole: "nurse",
  },
  {
    photo: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80&fit=crop&crop=top",
    name: "Ben Nakamura",
    role: "💊 Surgical Nurse",
    desc: "Specialised surgical theatre nurse assisting Dr. Chen and Dr. Hassan in all procedures with precision and care.",
    dataRole: "nurse",
  },
  {
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80&fit=crop&crop=top",
    name: "Clara Simmons",
    role: "🤝 Client Relations Manager",
    desc: "Clara is the warm face that greets every client. She manages bookings, communications and ensures every visit runs smoothly.",
    dataRole: "support",
  },
  {
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80&fit=crop&crop=top",
    name: "Daniel Wright",
    role: "🔬 Lab Technician",
    desc: "Our in-house diagnostics expert, Daniel ensures all lab results are processed accurately and delivered same-day.",
    dataRole: "support",
  },
];

// ── Modal Component ──
function Modal({ id, onClose }: { id: string | null; onClose: () => void }) {
  const d = id ? doctors[id] : null;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className={`modal-overlay ${id ? "open" : ""}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {d && (
        <div className="modal">
          <button className="modal-close-btn" onClick={onClose}>✕</button>
          <div className="modal-hero">
            <div className="modal-photo">
              <img src={d.photo} alt={d.name} />
              <div className="modal-photo-overlay" />
            </div>
            <div className="modal-intro">
              <div className="modal-role">{d.role}</div>
              <div className="modal-name">{d.name}</div>
              <div className="modal-qual">{d.qual}</div>
              <div className="modal-rating">
                <span className="modal-stars">★★★★★</span>
                <span className="modal-rating-text">{d.rating}</span>
              </div>
            </div>
          </div>
          <div className="modal-stats">
            {d.stats.map((s, i) => (
              <div key={i} className="mstat">
                <div className="mstat-num">{s.num}</div>
                <div className="mstat-lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
          <div className="modal-body-inner">
            <h4>About</h4>
            <p>{d.about}</p>
            <h4>Specialisations</h4>
            <div className="modal-spec-tags">
              {d.specs.map((s, i) => <span key={i} className="modal-spec-tag">{s}</span>)}
            </div>
            <h4>Education &amp; Credentials</h4>
            <div className="edu-list">
              {d.edu.map((e, i) => (
                <div key={i} className="edu-item">
                  <div className="edu-icon">{e.icon}</div>
                  <div className="edu-text">
                    <h5>{e.title}</h5>
                    <p>{e.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="modal-footer-btns">
            <a href="/book-appointment" className="btn-primary">📅 Book Appointment</a>
            <a href="mailto:hello@pawcare.com" className="btn-outline">✉️ Send a Message</a>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Scroll Reveal Hook ──
function useScrollReveal() {
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.08 }
    );
    reveals.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);
}

// ── Main Page ──
export default function TeamPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [modalId, setModalId] = useState<string | null>(null);

  useScrollReveal();

  useEffect(() => {
    document.body.style.overflow = modalId ? "hidden" : "";
  }, [modalId]);

  const filterTabs = [
    { id: "all", label: "🐾 All Team", count: 8 },
    { id: "vet", label: "🩺 Veterinarians", count: 4 },
    { id: "surgeon", label: "🏥 Surgeons", count: 2 },
    { id: "nurse", label: "💊 Vet Nurses", count: 2 },
    { id: "support", label: "🤝 Support Staff", count: 3 },
  ];

  const isVisible = (role: string) => activeFilter === "all" || role === activeFilter;

  return (
    
    <>
    <Navbar />
      <style>{`
        :root {
          --blue: #4A90C4;
          --blue-light: #6BAED6;
          --blue-pale: #EAF4FB;
          --blue-deep: #2C6E9E;
          --teal: #4DBDBD;
          --teal-light: #A8E0E0;
          --teal-pale: #E8F8F8;
          --white: #FFFFFF;
          --gray-light: #F4F7F9;
          --gray-mid: #D0DDE8;
          --gray-text: #6B7F8E;
          --dark: #1A2E3B;
        }

        @keyframes blink { 0%,100%{opacity:1;}50%{opacity:0.3;} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(22px);}to{opacity:1;transform:translateY(0);} }

        /* ── HERO ── */
        .team-hero {
          min-height: 500px;
          position: relative; overflow: hidden;
          display: flex; align-items: center;
        }
        .hero-gradient {
          position: absolute; inset: 0;
          background: linear-gradient(125deg, var(--blue-deep) 0%, #1e607a 40%, #1a8a8a 100%);
        }
        .hero-bg { position: absolute; inset: 0; }
        .hero-bg img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: center 40%;
          opacity: 0.15; mix-blend-mode: luminosity;
        }
        .hero-dots {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px);
          background-size: 36px 36px;
        }
        .team-hero::after {
          content: '';
          position: absolute; bottom: -1px; left: 0; right: 0; height: 90px;
          background: var(--white);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .hero-inner {
          position: relative; z-index: 2;
          max-width: 1180px; margin: 0 auto;
          padding: 90px 64px 110px;
          width: 100%; text-align: center;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.22);
          border-radius: 50px; padding: 8px 20px;
          font-size: 0.78rem; font-weight: 600; color: rgba(255,255,255,0.9);
          text-transform: uppercase; letter-spacing: 0.08em;
          margin-bottom: 24px; backdrop-filter: blur(8px);
          animation: fadeUp 0.8s ease 0.1s both;
        }
        .badge-dot { width:8px; height:8px; border-radius:50%; background:var(--teal-light); animation:blink 1.8s infinite; }
        .hero-inner h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.6rem, 5vw, 4rem);
          color: white; line-height: 1.1;
          margin-bottom: 20px;
          animation: fadeUp 0.8s ease 0.2s both;
        }
        .hero-inner h1 em { font-style: italic; color: var(--teal-light); }
        .hero-inner > p {
          font-size: 1.05rem; color: rgba(255,255,255,0.72);
          max-width: 560px; margin: 0 auto 44px;
          line-height: 1.75;
          animation: fadeUp 0.8s ease 0.35s both;
        }
        .hero-pills {
          display: flex; align-items: center; justify-content: center;
          gap: 16px; flex-wrap: wrap;
          animation: fadeUp 0.8s ease 0.5s both;
        }
        .hero-pill {
          background: rgba(255,255,255,0.13);
          border: 1px solid rgba(255,255,255,0.22);
          border-radius: 50px; padding: 10px 22px;
          display: flex; align-items: center; gap: 10px;
          backdrop-filter: blur(8px);
          transition: background 0.2s;
        }
        .hero-pill:hover { background: rgba(255,255,255,0.2); }
        .pill-icon { font-size: 1.1rem; }
        .pill-text { display: flex; flex-direction: column; gap: 1px; }
        .pill-val { font-size: 1rem; font-weight: 700; color: white; line-height: 1; font-family: 'Playfair Display', serif; }
        .pill-lbl { font-size: 0.7rem; color: rgba(255,255,255,0.6); text-transform: uppercase; letter-spacing: 0.06em; }

        /* ── FILTER BAR ── */
        .filter-bar {
          background: var(--white);
          border-bottom: 1px solid var(--gray-mid);
          position: sticky; top: 76px; z-index: 90;
          box-shadow: 0 4px 20px rgba(44,110,158,0.06);
        }
        .filter-bar-inner {
          max-width: 1180px; margin: 0 auto;
          padding: 0 64px;
          display: flex; align-items: center;
          overflow-x: auto; scrollbar-width: none;
        }
        .filter-bar-inner::-webkit-scrollbar { display: none; }
        .ftab {
          padding: 18px 26px;
          font-size: 0.86rem; font-weight: 600; color: var(--gray-text);
          border-bottom: 3px solid transparent;
          cursor: pointer; white-space: nowrap;
          background: none; border-top: none; border-left: none; border-right: none;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.25s; display: flex; align-items: center; gap: 7px;
        }
        .ftab:hover { color: var(--blue-deep); }
        .ftab.active { color: var(--blue-deep); border-bottom-color: var(--blue); }
        .ftab-count {
          background: var(--blue-pale); color: var(--blue);
          font-size: 0.68rem; font-weight: 700;
          padding: 2px 7px; border-radius: 20px;
          transition: all 0.2s;
        }
        .ftab.active .ftab-count { background: var(--blue); color: white; }

        /* ── PAGE BODY ── */
        .page-body {
          max-width: 1180px; margin: 0 auto;
          padding: 72px 64px 100px;
        }

        /* ── SCROLL REVEAL ── */
        .reveal { opacity: 0; transform: translateY(36px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal.in { opacity: 1; transform: none; }
        .reveal.delay-1 { transition-delay: 0.1s; }
        .reveal.delay-2 { transition-delay: 0.2s; }
        .reveal.delay-3 { transition-delay: 0.3s; }

        /* ── SECTION EYEBROW ── */
        .section-eyebrow {
          display: flex; align-items: center; gap: 10px;
          font-size: 0.76rem; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.1em; color: var(--teal); margin-bottom: 32px;
        }
        .section-eyebrow::before {
          content:''; display:block; width:28px; height:2px;
          background: linear-gradient(90deg,var(--blue),var(--teal)); border-radius:2px;
        }

        /* ── LEAD CARD ── */
        .lead-section { margin-bottom: 80px; }
        .lead-card {
          display: grid; grid-template-columns: 420px 1fr;
          border-radius: 36px; overflow: hidden;
          box-shadow: 0 24px 70px rgba(44,110,158,0.14);
          border: 1px solid rgba(74,144,196,0.1);
          background: white;
          transition: transform 0.4s, box-shadow 0.4s;
        }
        .lead-card:hover { transform: translateY(-6px); box-shadow: 0 36px 90px rgba(44,110,158,0.2); }
        .lead-photo-wrap {
          position: relative; overflow: hidden;
          background: linear-gradient(160deg, var(--blue-pale), var(--teal-pale));
        }
        .lead-photo-wrap img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: top center;
          transition: transform 0.6s ease;
          min-height: 480px;
        }
        .lead-card:hover .lead-photo-wrap img { transform: scale(1.04); }
        .lead-photo-wrap::after {
          content:''; position:absolute; bottom:0; left:0; right:0; height:160px;
          background: linear-gradient(to top, rgba(26,46,59,0.5), transparent);
        }
        .lead-exp-badge {
          position: absolute; bottom: 28px; left: 28px; z-index: 2;
          background: white; border-radius: 16px;
          padding: 14px 18px;
          box-shadow: 0 8px 28px rgba(0,0,0,0.18);
          display: flex; flex-direction: column; gap: 2px;
        }
        .leb-num { font-family:'Playfair Display',serif; font-size:1.8rem; font-weight:700; color:var(--blue-deep); line-height:1; }
        .leb-label { font-size:0.72rem; color:var(--gray-text); text-transform:uppercase; letter-spacing:0.06em; }
        .cert-row { position:absolute; top:24px; left:24px; z-index:2; display:flex; gap:8px; }
        .cert-badge {
          background:rgba(255,255,255,0.92); backdrop-filter:blur(8px);
          border-radius:50px; padding:5px 12px;
          font-size:0.7rem; font-weight:700; color:var(--blue-deep);
          border:1px solid rgba(74,144,196,0.2);
        }
        .lead-content {
          padding: 56px 52px;
          display: flex; flex-direction: column; justify-content: center;
          background: linear-gradient(160deg, var(--white) 0%, var(--blue-pale) 100%);
        }
        .lead-role {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 0.76rem; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.1em; color: var(--teal); margin-bottom: 10px;
        }
        .lead-content h2 { font-family:'Playfair Display',serif; font-size:2.4rem; color:var(--dark); margin-bottom:8px; line-height:1.1; }
        .lead-content h2 span { font-style:italic; color:var(--blue-deep); }
        .lead-qualifier { font-size:0.84rem; color:var(--gray-text); margin-bottom:22px; }
        .lead-content > p { font-size:0.95rem; line-height:1.8; color:var(--gray-text); margin-bottom:28px; }
        .specialty-tags { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:32px; }
        .spec-tag {
          background:var(--blue-pale); color:var(--blue-deep);
          border:1px solid rgba(74,144,196,0.18);
          border-radius:50px; padding:6px 14px;
          font-size:0.78rem; font-weight:600;
        }
        .lead-stats { display:flex; gap:28px; padding:24px 0; border-top:1px solid var(--gray-mid); margin-bottom:28px; }
        .ls { display:flex; flex-direction:column; gap:3px; }
        .ls-num { font-family:'Playfair Display',serif; font-size:1.6rem; font-weight:700; color:var(--blue-deep); line-height:1; }
        .ls-lbl { font-size:0.72rem; color:var(--gray-text); text-transform:uppercase; letter-spacing:0.06em; }
        .ls-div { width:1px; background:var(--gray-mid); }
        .lead-actions { display:flex; gap:12px; }

        /* ── BUTTONS ── */
        .btn-primary {
          background: linear-gradient(135deg, var(--blue-deep), var(--teal));
          color: white; padding: 13px 30px; border-radius: 50px;
          font-size: 0.9rem; font-weight: 600; text-decoration: none;
          box-shadow: 0 6px 20px rgba(74,144,196,0.4);
          transition: transform 0.2s, box-shadow 0.2s;
          display: inline-flex; align-items: center; gap: 8px;
          cursor: pointer; border: none; font-family: 'DM Sans', sans-serif;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(74,144,196,0.5); }
        .btn-outline {
          border: 2px solid var(--blue); color: var(--blue);
          background: none; padding: 13px 26px; border-radius: 50px;
          font-size: 0.9rem; font-weight: 600; cursor: pointer;
          font-family: 'DM Sans', sans-serif; text-decoration: none;
          transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px;
        }
        .btn-outline:hover { background: var(--blue-pale); }
        .btn-white {
          background: white; color: var(--blue-deep);
          padding: 13px 30px; border-radius: 50px;
          font-size: 0.9rem; font-weight: 700;
          text-decoration: none;
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
          transition: transform 0.2s;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .btn-white:hover { transform: translateY(-2px); }
        .btn-ghost-w {
          border: 1.5px solid rgba(255,255,255,0.4); color: white;
          padding: 13px 26px; border-radius: 50px;
          font-size: 0.9rem; font-weight: 600; text-decoration: none;
          transition: background 0.2s;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .btn-ghost-w:hover { background: rgba(255,255,255,0.1); }

        /* ── TEAM GRID ── */
        .team-section { margin-bottom: 80px; }
        .section-title-row {
          display: flex; align-items: baseline; justify-content: space-between;
          margin-bottom: 36px;
        }
        .section-title-row h2 { font-family:'Playfair Display',serif; font-size:2rem; color:var(--dark); }
        .see-all {
          font-size: 0.85rem; font-weight: 600; color: var(--blue);
          text-decoration: none; display: flex; align-items: center; gap: 6px;
          transition: gap 0.2s;
        }
        .see-all:hover { gap: 10px; }
        .team-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:28px; }
        .team-card {
          background: white; border-radius: 28px;
          border: 1px solid var(--gray-mid);
          overflow: hidden;
          transition: transform 0.35s, box-shadow 0.35s, border-color 0.3s;
          cursor: pointer;
          position: relative;
        }
        .team-card:hover { transform:translateY(-10px); box-shadow:0 28px 64px rgba(44,110,158,0.15); border-color:rgba(74,144,196,0.2); }
        .team-card::before {
          content:''; position:absolute; top:0; left:0; right:0; height:4px;
          background:linear-gradient(90deg,var(--blue),var(--teal));
          transform:scaleX(0); transform-origin:left;
          transition:transform 0.4s; z-index:1;
        }
        .team-card:hover::before { transform:scaleX(1); }
        .tc-photo-wrap { height:260px; position:relative; overflow:hidden; }
        .tc-photo-wrap img { width:100%; height:100%; object-fit:cover; object-position:top center; transition:transform 0.5s ease; }
        .team-card:hover .tc-photo-wrap img { transform:scale(1.06); }
        .tc-photo-overlay {
          position:absolute; inset:0;
          background:linear-gradient(to top, rgba(26,46,59,0.7) 0%, transparent 55%);
          opacity:0; transition:opacity 0.35s;
        }
        .team-card:hover .tc-photo-overlay { opacity:1; }
        .tc-social {
          position:absolute; bottom:18px; left:0; right:0;
          display:flex; justify-content:center; gap:10px;
          opacity:0; transform:translateY(12px);
          transition:opacity 0.35s, transform 0.35s; z-index:2;
        }
        .team-card:hover .tc-social { opacity:1; transform:translateY(0); }
        .tc-social a {
          width:36px; height:36px; border-radius:50%;
          background:rgba(255,255,255,0.9); backdrop-filter:blur(8px);
          display:flex; align-items:center; justify-content:center;
          font-size:0.9rem; text-decoration:none;
          transition:background 0.2s, transform 0.2s;
          border:1px solid rgba(255,255,255,0.5);
        }
        .tc-social a:hover { background:white; transform:scale(1.1); }
        .tc-avail {
          position:absolute; top:16px; right:16px; z-index:2;
          background:white; border-radius:50px; padding:5px 10px;
          display:flex; align-items:center; gap:5px;
          font-size:0.68rem; font-weight:700; color:var(--dark);
          box-shadow:0 2px 10px rgba(0,0,0,0.12);
        }
        .avail-dot { width:7px; height:7px; border-radius:50%; background:#27AE60; animation:blink 1.8s infinite; }
        .avail-dot.busy { background:#F39C12; }
        .tc-body { padding:24px 26px 28px; }
        .tc-role { font-size:0.72rem; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:var(--teal); margin-bottom:6px; }
        .tc-body h3 { font-family:'Playfair Display',serif; font-size:1.25rem; font-weight:700; color:var(--dark); margin-bottom:4px; }
        .tc-qual { font-size:0.78rem; color:var(--gray-text); margin-bottom:14px; }
        .tc-body p { font-size:0.86rem; line-height:1.65; color:var(--gray-text); margin-bottom:18px; }
        .tc-tags { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:20px; }
        .tc-tag {
          background:var(--blue-pale); color:var(--blue-deep);
          border:1px solid rgba(74,144,196,0.15);
          border-radius:50px; padding:4px 11px;
          font-size:0.72rem; font-weight:600;
        }
        .tc-footer { display:flex; align-items:center; justify-content:space-between; padding-top:16px; border-top:1px solid var(--gray-light); }
        .tc-rating { display:flex; align-items:center; gap:6px; }
        .tc-stars { color:#F5A623; font-size:0.82rem; letter-spacing:1px; }
        .tc-rating-num { font-size:0.82rem; font-weight:700; color:var(--dark); }
        .tc-rating-cnt { font-size:0.75rem; color:var(--gray-text); }
        .tc-book-btn {
          background:var(--blue-pale); color:var(--blue-deep);
          border:1px solid rgba(74,144,196,0.2);
          border-radius:50px; padding:8px 18px;
          font-size:0.78rem; font-weight:700;
          cursor:pointer; font-family:'DM Sans',sans-serif;
          text-decoration:none; transition:all 0.2s;
        }
        .tc-book-btn:hover {
          background:linear-gradient(135deg,var(--blue),var(--teal));
          color:white; border-color:transparent;
          box-shadow:0 4px 14px rgba(74,144,196,0.3);
          transform:translateY(-1px);
        }

        /* ── SUPPORT STAFF ── */
        .support-section { margin-bottom: 80px; }
        .support-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }
        .support-card {
          background:white; border-radius:20px;
          border:1px solid var(--gray-mid);
          padding:0 0 22px; overflow:hidden;
          text-align:center;
          transition:transform 0.3s, box-shadow 0.3s;
        }
        .support-card:hover { transform:translateY(-6px); box-shadow:0 16px 40px rgba(44,110,158,0.12); }
        .support-photo { height:160px; overflow:hidden; margin-bottom:18px; }
        .support-photo img { width:100%; height:100%; object-fit:cover; object-position:top; transition:transform 0.4s; }
        .support-card:hover .support-photo img { transform:scale(1.07); }
        .support-card h4 { font-size:0.95rem; font-weight:700; color:var(--dark); margin-bottom:4px; padding:0 16px; }
        .support-role { font-size:0.76rem; color:var(--teal); font-weight:600; text-transform:uppercase; letter-spacing:0.06em; margin-bottom:8px; }
        .support-card p { font-size:0.78rem; color:var(--gray-text); line-height:1.55; padding:0 16px; }

        /* ── CULTURE ── */
        .culture-section { margin-bottom: 80px; }
        .culture-header { text-align:center; margin-bottom:48px; }
        .culture-header .eyebrow { font-size:0.76rem; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:var(--teal); display:block; margin-bottom:12px; }
        .culture-header h2 { font-family:'Playfair Display',serif; font-size:2rem; color:var(--dark); }
        .culture-grid { display:grid; grid-template-columns:1fr 1fr 1fr; gap:0; border-radius:28px; overflow:hidden; box-shadow:0 16px 50px rgba(44,110,158,0.12); height:360px; }
        .culture-item { position:relative; overflow:hidden; cursor:pointer; }
        .culture-item img { width:100%; height:100%; object-fit:cover; object-position:center; transition:transform 0.6s ease; }
        .culture-item:hover img { transform:scale(1.08); }
        .culture-item-overlay {
          position:absolute; inset:0;
          background:linear-gradient(to top, rgba(26,46,59,0.75) 0%, rgba(26,46,59,0.2) 50%, transparent 100%);
          transition:background 0.3s;
        }
        .culture-item:hover .culture-item-overlay { background:linear-gradient(to top, rgba(44,110,158,0.8) 0%, rgba(44,110,158,0.3) 60%, transparent 100%); }
        .culture-item-text { position:absolute; bottom:24px; left:24px; right:24px; color:white; }
        .culture-item-text h4 { font-size:1.05rem; font-weight:700; margin-bottom:4px; }
        .culture-item-text p { font-size:0.78rem; color:rgba(255,255,255,0.75); line-height:1.5; }

        /* ── VALUES ── */
        .values-section {
          background:linear-gradient(160deg,var(--blue-pale) 0%,var(--teal-pale) 100%);
          border-radius:32px; padding:72px 64px;
          margin-bottom:80px; position:relative; overflow:hidden;
        }
        .values-section::before {
          content:'❤️'; position:absolute; right:-20px; top:-30px;
          font-size:260px; opacity:0.05; pointer-events:none;
        }
        .values-header { text-align:center; margin-bottom:52px; position:relative; }
        .values-header .eyebrow { font-size:0.76rem; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:var(--teal); display:block; margin-bottom:12px; }
        .values-header h2 { font-family:'Playfair Display',serif; font-size:2rem; color:var(--dark); }
        .values-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:24px; position:relative; }
        .value-card {
          background:white; border-radius:22px; padding:32px 26px;
          border:1px solid rgba(74,144,196,0.12);
          box-shadow:0 6px 24px rgba(44,110,158,0.08);
          text-align:center; transition:transform 0.3s, box-shadow 0.3s;
        }
        .value-card:hover { transform:translateY(-6px); box-shadow:0 16px 40px rgba(44,110,158,0.14); }
        .value-icon {
          width:66px; height:66px; border-radius:20px;
          background:linear-gradient(135deg,var(--blue-pale),var(--teal-pale));
          display:flex; align-items:center; justify-content:center;
          font-size:1.8rem; margin:0 auto 20px;
          border:1px solid rgba(74,144,196,0.15);
          transition:background 0.3s, transform 0.3s;
        }
        .value-card:hover .value-icon { background:linear-gradient(135deg,var(--blue),var(--teal)); transform:scale(1.08) rotate(-4deg); }
        .value-card h4 { font-size:1rem; font-weight:700; color:var(--dark); margin-bottom:10px; }
        .value-card p { font-size:0.84rem; color:var(--gray-text); line-height:1.65; }

        /* ── JOIN ── */
        .join-section {
          border-radius:32px; overflow:hidden;
          position:relative; min-height:280px;
          display:flex; align-items:center;
          margin-bottom:80px;
          box-shadow:0 16px 50px rgba(44,110,158,0.15);
        }
        .join-bg { position:absolute; inset:0; }
        .join-bg img { width:100%; height:100%; object-fit:cover; object-position:center 40%; }
        .join-bg::after {
          content:''; position:absolute; inset:0;
          background:linear-gradient(90deg, rgba(26,46,59,0.88) 0%, rgba(26,46,59,0.65) 55%, transparent 100%);
        }
        .join-content { position:relative; z-index:2; padding:60px 64px; max-width:580px; }
        .join-content .eyebrow { font-size:0.74rem; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:var(--teal-light); display:block; margin-bottom:14px; }
        .join-content h2 { font-family:'Playfair Display',serif; font-size:2rem; color:white; margin-bottom:14px; line-height:1.2; }
        .join-content p { color:rgba(255,255,255,0.72); font-size:0.95rem; line-height:1.65; margin-bottom:28px; }
        .join-actions { display:flex; gap:14px; }

        /* ── BOTTOM CTA ── */
        .bottom-cta {
          border-radius:36px; overflow:hidden;
          background:linear-gradient(135deg,var(--blue-deep) 0%,#1a6e8e 55%,var(--teal) 100%);
          padding:68px 80px;
          display:flex; align-items:center; justify-content:space-between;
          gap:48px; position:relative;
          box-shadow:0 24px 70px rgba(44,110,158,0.25);
        }
        .bottom-cta::before { content:'🐾'; position:absolute; right:-20px; bottom:-40px; font-size:320px; opacity:0.05; transform:rotate(-15deg); pointer-events:none; }
        .bottom-cta-text h2 { font-family:'Playfair Display',serif; font-size:2.2rem; color:white; margin-bottom:12px; line-height:1.2; }
        .bottom-cta-text p { color:rgba(255,255,255,0.72); font-size:1rem; line-height:1.6; max-width:480px; }
        .bottom-cta-actions { display:flex; gap:14px; flex-shrink:0; }

        /* ── MODAL ── */
        .modal-overlay {
          position:fixed; inset:0; z-index:1000;
          background:rgba(26,46,59,0.72); backdrop-filter:blur(6px);
          display:flex; align-items:center; justify-content:center; padding:24px;
          opacity:0; pointer-events:none; transition:opacity 0.3s;
        }
        .modal-overlay.open { opacity:1; pointer-events:all; }
        .modal {
          background:white; border-radius:32px;
          max-width:720px; width:100%; max-height:92vh; overflow-y:auto;
          box-shadow:0 32px 80px rgba(0,0,0,0.3);
          transform:scale(0.94) translateY(24px); transition:transform 0.35s;
          scrollbar-width:thin; position:relative;
        }
        .modal-overlay.open .modal { transform:scale(1) translateY(0); }
        .modal-hero { display:grid; grid-template-columns:280px 1fr; min-height:320px; }
        .modal-photo { position:relative; overflow:hidden; border-radius:32px 0 0 0; }
        .modal-photo img { width:100%; height:100%; object-fit:cover; object-position:top center; }
        .modal-photo-overlay { position:absolute; inset:0; background:linear-gradient(to top, rgba(26,46,59,0.4), transparent 60%); }
        .modal-intro {
          padding:36px 36px 28px;
          background:linear-gradient(160deg,var(--white),var(--blue-pale));
          display:flex; flex-direction:column; justify-content:center;
          border-radius:0 32px 0 0;
        }
        .modal-role { font-size:0.72rem; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:var(--teal); margin-bottom:8px; }
        .modal-name { font-family:'Playfair Display',serif; font-size:1.9rem; color:var(--dark); margin-bottom:6px; }
        .modal-qual { font-size:0.82rem; color:var(--gray-text); margin-bottom:18px; }
        .modal-rating { display:flex; align-items:center; gap:8px; }
        .modal-stars { color:#F5A623; font-size:0.9rem; }
        .modal-rating-text { font-size:0.82rem; color:var(--gray-text); }
        .modal-stats { display:flex; border-top:1px solid var(--gray-mid); border-bottom:1px solid var(--gray-mid); }
        .mstat { flex:1; padding:20px 24px; text-align:center; border-right:1px solid var(--gray-mid); }
        .mstat:last-child { border-right:none; }
        .mstat-num { font-family:'Playfair Display',serif; font-size:1.5rem; font-weight:700; color:var(--blue-deep); line-height:1; }
        .mstat-lbl { font-size:0.72rem; color:var(--gray-text); text-transform:uppercase; letter-spacing:0.05em; margin-top:4px; }
        .modal-body-inner { padding:32px 36px; }
        .modal-body-inner h4 { font-size:0.82rem; font-weight:700; text-transform:uppercase; letter-spacing:0.07em; color:var(--dark); margin-bottom:12px; }
        .modal-body-inner p { font-size:0.9rem; line-height:1.75; color:var(--gray-text); margin-bottom:28px; }
        .modal-spec-tags { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:28px; }
        .modal-spec-tag { background:var(--blue-pale); color:var(--blue-deep); border:1px solid rgba(74,144,196,0.15); border-radius:50px; padding:6px 14px; font-size:0.78rem; font-weight:600; }
        .edu-list { display:flex; flex-direction:column; gap:12px; margin-bottom:28px; }
        .edu-item { display:flex; align-items:flex-start; gap:12px; padding:14px 16px; background:var(--gray-light); border-radius:12px; }
        .edu-icon { font-size:1.1rem; flex-shrink:0; margin-top:2px; }
        .edu-text h5 { font-size:0.88rem; font-weight:700; color:var(--dark); margin-bottom:2px; }
        .edu-text p { font-size:0.78rem; color:var(--gray-text); margin:0; }
        .modal-footer-btns { display:flex; gap:12px; padding:28px 36px; border-top:1px solid var(--gray-mid); }
        .modal-close-btn {
          position:absolute; top:20px; right:20px; z-index:10;
          width:36px; height:36px; border-radius:50%;
          background:rgba(255,255,255,0.9); border:none; cursor:pointer;
          font-size:1rem; display:flex; align-items:center; justify-content:center;
          transition:background 0.2s;
        }
        .modal-close-btn:hover { background:white; }

        /* ── RESPONSIVE ── */
        @media(max-width:1000px){
          .hero-inner { padding:70px 24px 90px; }
          .filter-bar-inner { padding:0 24px; }
          .page-body { padding:48px 24px 80px; }
          .lead-card { grid-template-columns:1fr; }
          .lead-photo-wrap img { min-height:320px; }
          .lead-content { padding:36px 32px; }
          .team-grid { grid-template-columns:1fr 1fr; }
          .support-grid { grid-template-columns:1fr 1fr; }
          .values-grid { grid-template-columns:1fr 1fr; }
          .culture-grid { height:260px; }
          .bottom-cta { flex-direction:column; padding:48px 32px; text-align:center; }
          .bottom-cta-actions { justify-content:center; }
          .modal-hero { grid-template-columns:1fr; }
          .modal-photo { border-radius:32px 32px 0 0; height:260px; }
          .modal-intro { border-radius:0; }
          .join-content { padding:48px 32px; }
          .values-section { padding:52px 32px; }
        }
        @media(max-width:640px){
          .team-grid { grid-template-columns:1fr; }
          .support-grid { grid-template-columns:1fr 1fr; }
          .values-grid { grid-template-columns:1fr; }
          .culture-grid { grid-template-columns:1fr; height:auto; }
          .culture-item { height:180px; }
          .hero-pills { gap:10px; }
        }
      `}</style>

      {/* ── HERO ── */}
      <section className="team-hero">
        <div className="hero-gradient" />
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1400&q=80&fit=crop" alt="Vet team" />
        </div>
        <div className="hero-dots" />
        <div className="hero-inner">
          <div className="hero-badge">
            <div className="badge-dot" />
            Certified &amp; Compassionate Professionals
          </div>
          <h1>The Caring Hands<br />Behind <em>PawCare</em></h1>
          <p>Our team of board-certified veterinarians, surgeons, and care specialists are united by one passion — giving every animal the exceptional, loving care they deserve.</p>
          <div className="hero-pills">
            {[
              { icon: "👨‍⚕️", val: "8+", lbl: "Team Members" },
              { icon: "🎓", val: "100%", lbl: "Board Certified" },
              { icon: "⭐", val: "4.9", lbl: "Avg. Rating" },
              { icon: "🏆", val: "60+", lbl: "Yrs Combined Exp." },
            ].map((p, i) => (
              <div key={i} className="hero-pill">
                <div className="pill-icon">{p.icon}</div>
                <div className="pill-text">
                  <div className="pill-val">{p.val}</div>
                  <div className="pill-lbl">{p.lbl}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FILTER BAR ── */}
      <div className="filter-bar">
        <div className="filter-bar-inner">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              className={`ftab ${activeFilter === tab.id ? "active" : ""}`}
              onClick={() => setActiveFilter(tab.id)}
            >
              {tab.label} <span className="ftab-count">{tab.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── PAGE BODY ── */}
      <main className="page-body">

        {/* Lead Doctor Featured */}
        <div className={`lead-section reveal ${isVisible("vet") || activeFilter === "all" ? "" : "hidden"}`}>
          <div className="section-eyebrow">⭐ Chief Veterinarian</div>
          <div className="lead-card">
            <div className="lead-photo-wrap">
              <div className="cert-row">
                <span className="cert-badge">AVMA</span>
                <span className="cert-badge">BVMS</span>
              </div>
              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80&fit=crop&crop=top" alt="Dr. James Hartley" />
              <div className="lead-exp-badge">
                <div className="leb-num">15+</div>
                <div className="leb-label">Years Experience</div>
              </div>
            </div>
            <div className="lead-content">
              <div className="lead-role">⭐ Chief Veterinarian · Founder</div>
              <h2>Dr. James <span>Hartley</span></h2>
              <div className="lead-qualifier">BVMS, MRCVS · American Veterinary Medical Association</div>
              <p>Dr. Hartley founded PawCare with a single vision — to create a veterinary clinic where every pet is treated as family. With over 15 years of clinical experience spanning small animal internal medicine, preventive care and emergency treatment, he brings unmatched expertise with a gentle bedside manner that pets and owners love.</p>
              <div className="specialty-tags">
                {["Internal Medicine", "Preventive Care", "Emergency Medicine", "Geriatric Pet Care", "Exotic Animals"].map((t) => (
                  <span key={t} className="spec-tag">{t}</span>
                ))}
              </div>
              <div className="lead-stats">
                <div className="ls"><div className="ls-num">8,200+</div><div className="ls-lbl">Pets Treated</div></div>
                <div className="ls-div" />
                <div className="ls"><div className="ls-num">4.9★</div><div className="ls-lbl">Patient Rating</div></div>
                <div className="ls-div" />
                <div className="ls"><div className="ls-num">3</div><div className="ls-lbl">Published Papers</div></div>
              </div>
              <div className="lead-actions">
                <a href="/book-appointment" className="btn-primary">📅 Book with Dr. Hartley</a>
                <button className="btn-outline" onClick={() => setModalId("hartley")}>View Full Profile</button>
              </div>
            </div>
          </div>
        </div>

        {/* Specialist Vets Grid */}
        <div className="team-section">
          <div className="section-title-row reveal">
            <h2>Our Specialist Veterinarians</h2>
            <a href="/book-appointment" className="see-all">Book a Specialist →</a>
          </div>
          <div className="team-grid">
            {teamCards.map((card) => (
              isVisible(card.dataRole) && (
                <div
                  key={card.id}
                  className={`team-card reveal ${card.delay}`}
                  onClick={() => setModalId(card.id)}
                >
                  <div className="tc-photo-wrap">
                    <img src={card.photo} alt={card.name} />
                    <div className="tc-photo-overlay" />
                    <div className="tc-avail">
                      <div className={`avail-dot ${card.avail ? "" : "busy"}`} />
                      {card.availText}
                    </div>
                    <div className="tc-social">
                      <a href="#" title="LinkedIn" onClick={(e) => e.stopPropagation()}>💼</a>
                      <a href="#" title="Email" onClick={(e) => e.stopPropagation()}>✉️</a>
                      <a href="/book-appointment" title="Book" onClick={(e) => e.stopPropagation()}>📅</a>
                    </div>
                  </div>
                  <div className="tc-body">
                    <div className="tc-role">{card.role}</div>
                    <h3>{card.name}</h3>
                    <div className="tc-qual">{card.qual}</div>
                    <p>{card.desc}</p>
                    <div className="tc-tags">
                      {card.tags.map((t) => <span key={t} className="tc-tag">{t}</span>)}
                    </div>
                    <div className="tc-footer">
                      <div className="tc-rating">
                        <span className="tc-stars">★★★★★</span>
                        <span className="tc-rating-num">{card.rating}</span>
                        <span className="tc-rating-cnt">({card.reviews} reviews)</span>
                      </div>
                      <a href="/book-appointment" className="tc-book-btn" onClick={(e) => e.stopPropagation()}>Book →</a>
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>

        {/* Support Staff */}
        {(activeFilter === "all" || activeFilter === "nurse" || activeFilter === "support") && (
          <div className="support-section reveal">
            <div className="section-title-row" style={{ marginBottom: "28px" }}>
              <h2>Support &amp; Care Team</h2>
            </div>
            <div className="support-grid">
              {supportCards.map((s, i) => (
                isVisible(s.dataRole) && (
                  <div key={i} className="support-card">
                    <div className="support-photo">
                      <img src={s.photo} alt={s.name} />
                    </div>
                    <h4>{s.name}</h4>
                    <div className="support-role">{s.role}</div>
                    <p>{s.desc}</p>
                  </div>
                )
              ))}
            </div>
          </div>
        )}

        {/* Clinic Culture Photos */}
        <div className="culture-section reveal">
          <div className="culture-header">
            <span className="eyebrow">Life at PawCare</span>
            <h2>A Clinic That Feels Like Family</h2>
          </div>
          <div className="culture-grid">
            {[
              { img: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=600&q=80&fit=crop", title: "Patient-First Care", desc: "Every animal is treated with patience and compassion" },
              { img: "https://images.unsplash.com/photo-1548767797-d8c844163c4a?w=600&q=80&fit=crop", title: "Fear-Free Environment", desc: "Calm, low-stress techniques for every visit" },
              { img: "https://images.unsplash.com/photo-1601758003122-53c40e686a19?w=600&q=80&fit=crop", title: "Happy Outcomes", desc: "98% of our patients leave healthier and happier" },
            ].map((c, i) => (
              <div key={i} className="culture-item">
                <img src={c.img} alt={c.title} />
                <div className="culture-item-overlay" />
                <div className="culture-item-text">
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="values-section reveal">
          <div className="values-header">
            <span className="eyebrow">What Drives Us</span>
            <h2>Our Core Values</h2>
          </div>
          <div className="values-grid">
            {[
              { icon: "❤️", title: "Compassion Above All", desc: "We treat every animal with the same love and care we'd give our own pets — always." },
              { icon: "🎓", title: "Relentless Excellence", desc: "Our team undergoes continuous education to stay at the frontier of veterinary medicine." },
              { icon: "🤝", title: "Trust & Transparency", desc: "Clear communication, honest pricing, and no surprises — we keep you informed every step." },
              { icon: "🌱", title: "Community Focused", desc: "We partner with local shelters and run free community vaccination drives every quarter." },
            ].map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Join Us */}
        <div className="join-section reveal">
          <div className="join-bg">
            <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=1200&q=80&fit=crop" alt="Join the team" />
          </div>
          <div className="join-content">
            <span className="eyebrow">🌟 We&apos;re Hiring</span>
            <h2>Join the PawCare Family</h2>
            <p>Are you a passionate veterinary professional looking to make a real difference? We&apos;re always on the lookout for talented, caring individuals to join our growing team.</p>
            <div className="join-actions">
              <a href="#" className="btn-white">📋 View Open Positions</a>
              <a href="#" className="btn-ghost-w">✉️ Send Your CV</a>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bottom-cta reveal">
          <div className="bottom-cta-text">
            <h2>Ready to Meet Our Team in Person?</h2>
            <p>Book an appointment with your preferred specialist today. Our friendly staff will make you and your pet feel right at home from the moment you walk in.</p>
          </div>
          <div className="bottom-cta-actions">
            <a href="/book-appointment" className="btn-primary" style={{ whiteSpace: "nowrap" }}>📅 Book Appointment →</a>
            <a href="tel:+15551234567" className="btn-ghost-w" style={{ whiteSpace: "nowrap" }}>📞 Call Us</a>
          </div>
        </div>

      </main>

      {/* Modal */}
      <Modal id={modalId} onClose={() => setModalId(null)} />
        <Footer />
    </>
  );
}