"use client";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";







import { useState, useEffect, useRef } from "react";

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

// ── Toast Component ──
function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="toast">
      <span className="toast-icon">✅</span>
      <span>{message}</span>
      <button className="toast-close" onClick={onClose}>✕</button>
    </div>
  );
}

// ── FAQ Item ──
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`} onClick={() => setOpen(!open)}>
      <div className="faq-q">
        <span>{q}</span>
        <span className="faq-icon">{open ? "−" : "+"}</span>
      </div>
      <div className="faq-a"><p>{a}</p></div>
    </div>
  );
}

const faqs = [
  { q: "What are your opening hours?", a: "We're open Monday–Friday 8 AM–7 PM, Saturday 9 AM–5 PM, and Sunday 10 AM–3 PM. Our emergency line operates 24/7 — call us any time for urgent care." },
  { q: "Do I need an appointment for an emergency?", a: "No — walk-ins are always accepted for emergencies. Our critical care team led by Dr. Priya Nair is available around the clock. For non-urgent visits we recommend booking ahead to avoid wait times." },
  { q: "How do I request a specific veterinarian?", a: "Simply mention your preferred doctor when booking online or over the phone. We'll do our best to match you with your requested specialist based on their availability." },
  { q: "Do you offer home visits?", a: "Yes, we offer home visit consultations for mobility-limited pets and their owners. Please call or email us to arrange a suitable time and get a quote." },
  { q: "What payment methods do you accept?", a: "We accept all major credit/debit cards, bank transfers, and cash. We also work with most major pet insurance providers — just bring your policy details and we'll handle the claim directly." },
  { q: "Can I get a second opinion on a diagnosis?", a: "Absolutely. We welcome second opinion consultations and will review any prior records, imaging, or lab work. Your pet's health is what matters most." },
];

export default function ContactPage() {
  useScrollReveal();

  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", subject: "general", pet: "", message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitting(false);
    setToast("Thanks! We'll be in touch within 24 hours 🐾");
    setFormData({ name: "", email: "", phone: "", subject: "general", pet: "", message: "" });
  };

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
        @keyframes fadeDown { from{opacity:0;transform:translateY(-16px);}to{opacity:1;transform:translateY(0);} }
        @keyframes slideInRight { from{opacity:0;transform:translateX(40px);}to{opacity:1;transform:translateX(0);} }
        @keyframes toastIn { from{opacity:0;transform:translateY(20px) scale(0.95);}to{opacity:1;transform:translateY(0) scale(1);} }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{transform:scale(1);}50%{transform:scale(1.08);} }
        @keyframes float {
          0%,100%{transform:translateY(0px) rotate(-2deg);}
          50%{transform:translateY(-12px) rotate(2deg);}
        }

        /* ── HERO ── */
        .contact-hero {
          min-height: 480px;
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
          object-fit: cover; object-position: center 35%;
          opacity: 0.12; mix-blend-mode: luminosity;
        }
        .hero-dots {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px);
          background-size: 36px 36px;
        }
        /* decorative circles */
        .hero-deco-circle {
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.08);
          pointer-events: none;
        }
        .hero-deco-circle.c1 { width: 420px; height: 420px; right: -80px; top: -120px; }
        .hero-deco-circle.c2 { width: 280px; height: 280px; right: 60px; top: -20px; }
        .hero-deco-circle.c3 { width: 160px; height: 160px; right: 150px; top: 80px; background: rgba(77,189,189,0.06); }

        .contact-hero::after {
          content: '';
          position: absolute; bottom: -1px; left: 0; right: 0; height: 90px;
          background: var(--white);
          clip-path: ellipse(55% 100% at 50% 100%);
        }
        .hero-inner {
          position: relative; z-index: 2;
          max-width: 1180px; margin: 0 auto;
          padding: 90px 64px 110px;
          width: 100%;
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
          font-size: clamp(2.4rem, 5vw, 3.8rem);
          color: white; line-height: 1.1;
          margin-bottom: 18px; max-width: 620px;
          animation: fadeUp 0.8s ease 0.2s both;
        }
        .hero-inner h1 em { font-style: italic; color: var(--teal-light); }
        .hero-inner > p {
          font-size: 1.05rem; color: rgba(255,255,255,0.72);
          max-width: 500px; line-height: 1.75;
          margin-bottom: 40px;
          animation: fadeUp 0.8s ease 0.35s both;
        }
        .hero-quick-links {
          display: flex; gap: 12px; flex-wrap: wrap;
          animation: fadeUp 0.8s ease 0.5s both;
        }
        .hero-quick-link {
          display: flex; align-items: center; gap: 8px;
          background: rgba(255,255,255,0.13); border: 1px solid rgba(255,255,255,0.22);
          border-radius: 50px; padding: 10px 20px;
          color: white; text-decoration: none;
          font-size: 0.86rem; font-weight: 600;
          backdrop-filter: blur(8px); transition: background 0.2s, transform 0.2s;
        }
        .hero-quick-link:hover { background: rgba(255,255,255,0.22); transform: translateY(-2px); }

        /* floating card on hero right */
        .hero-float-card {
          position: absolute; right: 64px; bottom: 40px; z-index: 3;
          background: white; border-radius: 24px;
          padding: 22px 28px;
          box-shadow: 0 24px 60px rgba(0,0,0,0.2);
          display: flex; align-items: center; gap: 18px;
          animation: slideInRight 0.8s ease 0.6s both;
          border: 1px solid rgba(74,144,196,0.1);
          max-width: 300px;
        }
        .hfc-icon {
          width: 52px; height: 52px; border-radius: 16px; flex-shrink: 0;
          background: linear-gradient(135deg, var(--blue-pale), var(--teal-pale));
          display: flex; align-items: center; justify-content: center;
          font-size: 1.4rem;
          border: 1px solid rgba(74,144,196,0.15);
        }
        .hfc-text { display: flex; flex-direction: column; gap: 3px; }
        .hfc-label { font-size: 0.72rem; color: var(--gray-text); text-transform: uppercase; letter-spacing: 0.07em; }
        .hfc-value { font-family: 'Playfair Display', serif; font-size: 1.05rem; font-weight: 700; color: var(--dark); }
        .hfc-sub { font-size: 0.75rem; color: var(--teal); font-weight: 600; }

        /* ── PAGE BODY ── */
        .page-body {
          max-width: 1180px; margin: 0 auto;
          padding: 72px 64px 100px;
        }

        /* ── SCROLL REVEAL ── */
        .reveal { opacity:0; transform:translateY(36px); transition:opacity 0.7s ease, transform 0.7s ease; }
        .reveal.in { opacity:1; transform:none; }
        .reveal.delay-1 { transition-delay:0.1s; }
        .reveal.delay-2 { transition-delay:0.2s; }
        .reveal.delay-3 { transition-delay:0.3s; }

        /* ── SECTION EYEBROW ── */
        .section-eyebrow {
          display: flex; align-items: center; gap: 10px;
          font-size: 0.76rem; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.1em; color: var(--teal); margin-bottom: 10px;
        }
        .section-eyebrow::before {
          content:''; display:block; width:28px; height:2px;
          background: linear-gradient(90deg,var(--blue),var(--teal)); border-radius:2px;
        }

        /* ── CONTACT INFO CARDS ── */
        .contact-info-section { margin-bottom: 72px; }
        .info-cards-grid {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .info-card {
          background: white; border-radius: 24px;
          border: 1px solid var(--gray-mid);
          padding: 28px 24px 24px;
          display: flex; flex-direction: column;
          transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
          position: relative; overflow: hidden;
          text-decoration: none;
        }
        .info-card::before {
          content:''; position:absolute; top:0; left:0; right:0; height:3px;
          background: linear-gradient(90deg, var(--blue), var(--teal));
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.4s;
        }
        .info-card:hover::before { transform: scaleX(1); }
        .info-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 24px 56px rgba(44,110,158,0.14);
          border-color: rgba(74,144,196,0.2);
        }
        .ic-icon {
          width: 56px; height: 56px; border-radius: 17px;
          background: linear-gradient(135deg, var(--blue-pale), var(--teal-pale));
          display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem; margin-bottom: 18px;
          border: 1px solid rgba(74,144,196,0.12);
          transition: background 0.3s, transform 0.3s;
        }
        .info-card:hover .ic-icon {
          background: linear-gradient(135deg, var(--blue), var(--teal));
          transform: scale(1.08) rotate(-5deg);
        }
        .ic-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.09em; color: var(--teal); margin-bottom: 6px; }
        .ic-value { font-family: 'Playfair Display', serif; font-size: 1.05rem; font-weight: 700; color: var(--dark); margin-bottom: 6px; line-height: 1.3; }
        .ic-sub { font-size: 0.78rem; color: var(--gray-text); line-height: 1.5; }
        .ic-cta {
          margin-top: auto; padding-top: 16px;
          font-size: 0.78rem; font-weight: 700; color: var(--blue);
          display: flex; align-items: center; gap: 5px;
        }

        /* ── MAIN CONTENT: FORM + SIDEBAR ── */
        .contact-main {
          display: grid; grid-template-columns: 1fr 380px;
          gap: 40px; margin-bottom: 80px; align-items: start;
        }

        /* ── FORM PANEL ── */
        .form-panel {
          background: white; border-radius: 32px;
          border: 1px solid var(--gray-mid);
          padding: 48px;
          box-shadow: 0 12px 40px rgba(44,110,158,0.08);
        }
        .form-panel-header { margin-bottom: 36px; }
        .form-panel-header h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.9rem; color: var(--dark); margin-bottom: 8px;
        }
        .form-panel-header p { font-size: 0.9rem; color: var(--gray-text); line-height: 1.65; }

        /* subject tabs */
        .subject-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px; }
        .subject-tab {
          padding: 8px 18px; border-radius: 50px;
          font-size: 0.8rem; font-weight: 600;
          border: 1.5px solid var(--gray-mid); background: none;
          color: var(--gray-text); cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
        }
        .subject-tab:hover { border-color: var(--blue); color: var(--blue); }
        .subject-tab.active {
          background: linear-gradient(135deg, var(--blue-deep), var(--teal));
          color: white; border-color: transparent;
          box-shadow: 0 4px 14px rgba(74,144,196,0.35);
        }

        /* form grid */
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .form-group { display: flex; flex-direction: column; gap: 7px; }
        .form-group.full { grid-column: 1 / -1; }
        .form-label {
          font-size: 0.8rem; font-weight: 700; color: var(--dark);
          display: flex; align-items: center; gap: 6px;
        }
        .form-label .required { color: var(--teal); }
        .form-input, .form-select, .form-textarea {
          padding: 13px 16px; border-radius: 12px;
          border: 1.5px solid var(--gray-mid);
          font-size: 0.9rem; color: var(--dark);
          background: var(--gray-light);
          font-family: 'DM Sans', sans-serif;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
          outline: none; width: 100%;
        }
        .form-input:focus, .form-select:focus, .form-textarea:focus {
          border-color: var(--blue);
          background: white;
          box-shadow: 0 0 0 4px rgba(74,144,196,0.1);
        }
        .form-input::placeholder, .form-textarea::placeholder { color: #aab8c2; }
        .form-textarea { resize: vertical; min-height: 130px; line-height: 1.65; }
        .form-select { cursor: pointer; appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B7F8E' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: right 14px center;
          padding-right: 36px;
        }

        /* character count */
        .char-count { font-size: 0.72rem; color: var(--gray-text); text-align: right; }

        /* submit */
        .form-submit-row {
          display: flex; align-items: center; justify-content: space-between;
          margin-top: 28px; gap: 16px; flex-wrap: wrap;
        }
        .form-note { font-size: 0.78rem; color: var(--gray-text); display: flex; align-items: center; gap: 5px; }
        .btn-submit {
          background: linear-gradient(135deg, var(--blue-deep), var(--teal));
          color: white; padding: 14px 36px; border-radius: 50px;
          font-size: 0.95rem; font-weight: 700;
          border: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          box-shadow: 0 6px 20px rgba(74,144,196,0.4);
          transition: transform 0.2s, box-shadow 0.2s;
          display: inline-flex; align-items: center; gap: 10px;
          min-width: 180px; justify-content: center;
        }
        .btn-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(74,144,196,0.5); }
        .btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }
        .spinner {
          width: 18px; height: 18px; border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.35);
          border-top-color: white;
          animation: spin 0.7s linear infinite;
        }

        /* ── SIDEBAR ── */
        .contact-sidebar { display: flex; flex-direction: column; gap: 24px; }

        /* hours card */
        .hours-card {
          background: white; border-radius: 28px;
          border: 1px solid var(--gray-mid);
          overflow: hidden;
          box-shadow: 0 8px 28px rgba(44,110,158,0.07);
        }
        .hours-card-header {
          background: linear-gradient(135deg, var(--blue-deep), #1a7a8a);
          padding: 24px 28px 20px;
          position: relative; overflow: hidden;
        }
        .hours-card-header::after {
          content:'🕐'; position:absolute; right:-10px; bottom:-20px;
          font-size:90px; opacity:0.1; pointer-events:none;
        }
        .hours-card-header h3 { font-family:'Playfair Display',serif; font-size:1.2rem; color:white; margin-bottom:4px; }
        .hours-card-header p { font-size:0.78rem; color:rgba(255,255,255,0.7); }
        .hours-list { padding: 22px 28px; display: flex; flex-direction: column; gap: 0; }
        .hours-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 11px 0; border-bottom: 1px solid var(--gray-light);
          font-size: 0.85rem;
        }
        .hours-row:last-child { border-bottom: none; }
        .hours-day { font-weight: 600; color: var(--dark); }
        .hours-time { color: var(--gray-text); }
        .hours-time.emerg { color: var(--teal); font-weight: 700; }
        .hours-today { background: var(--blue-pale); border-radius: 8px; margin: 0 -4px; padding: 11px 4px; }
        .hours-today .hours-day { color: var(--blue-deep); }
        .hours-badge {
          background: var(--teal); color: white;
          border-radius: 50px; padding: 2px 8px;
          font-size: 0.65rem; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        /* emergency card */
        .emergency-card {
          background: linear-gradient(135deg, #1A2E3B, #1e4a5a);
          border-radius: 28px; padding: 28px;
          position: relative; overflow: hidden;
        }
        .emergency-card::before {
          content:'🚨'; position:absolute; right:-8px; bottom:-12px;
          font-size:100px; opacity:0.08; pointer-events:none;
        }
        .ec-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(255,80,80,0.15); border: 1px solid rgba(255,80,80,0.3);
          border-radius: 50px; padding: 5px 13px;
          font-size: 0.72rem; font-weight: 700; color: #ff8080;
          text-transform: uppercase; letter-spacing: 0.08em;
          margin-bottom: 14px;
        }
        .ec-dot { width:7px; height:7px; border-radius:50%; background:#ff6060; animation:blink 1.4s infinite; }
        .emergency-card h3 { font-family:'Playfair Display',serif; font-size:1.25rem; color:white; margin-bottom:8px; }
        .emergency-card p { font-size:0.82rem; color:rgba(255,255,255,0.65); line-height:1.6; margin-bottom:18px; }
        .ec-number {
          display: flex; align-items: center; gap: 12px;
          background: rgba(255,255,255,0.08); border-radius: 16px;
          padding: 14px 18px; margin-bottom: 16px;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .ec-number-icon { font-size: 1.4rem; }
        .ec-number-text { display: flex; flex-direction: column; gap: 2px; }
        .ec-number-val { font-family:'Playfair Display',serif; font-size:1.15rem; font-weight:700; color:white; line-height:1; }
        .ec-number-lbl { font-size:0.7rem; color:rgba(255,255,255,0.5); }
        .btn-emergency {
          width:100%; background:#ff5252; color:white;
          border:none; border-radius:50px; padding:13px 20px;
          font-size:0.88rem; font-weight:700; cursor:pointer;
          font-family:'DM Sans',sans-serif;
          transition:background 0.2s, transform 0.2s;
          display:flex; align-items:center; justify-content:center; gap:8px;
          text-decoration: none;
        }
        .btn-emergency:hover { background:#ff3333; transform:translateY(-1px); }

        /* social card */
        .social-card {
          background: white; border-radius: 24px;
          border: 1px solid var(--gray-mid);
          padding: 24px 28px;
        }
        .social-card h4 { font-size:0.9rem; font-weight:700; color:var(--dark); margin-bottom:16px; }
        .social-links { display:flex; gap:10px; }
        .social-link {
          width:44px; height:44px; border-radius:14px;
          border:1.5px solid var(--gray-mid);
          display:flex; align-items:center; justify-content:center;
          font-size:1.1rem; text-decoration:none;
          transition:all 0.2s; background:var(--gray-light);
        }
        .social-link:hover { background:linear-gradient(135deg,var(--blue),var(--teal)); border-color:transparent; transform:translateY(-2px); box-shadow:0 6px 16px rgba(74,144,196,0.3); }

        /* ── MAP SECTION ── */
        .map-section { margin-bottom: 80px; }
        .map-section-header { text-align:center; margin-bottom:40px; }
        .map-section-header .eyebrow { font-size:0.76rem; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:var(--teal); display:block; margin-bottom:10px; }
        .map-section-header h2 { font-family:'Playfair Display',serif; font-size:2rem; color:var(--dark); }

        .map-container {
          border-radius: 32px; overflow: hidden;
          box-shadow: 0 16px 50px rgba(44,110,158,0.12);
          position: relative;
          border: 1px solid var(--gray-mid);
        }
        /* Stylized map placeholder */
        .map-visual {
          height: 420px; position:relative;
          background: linear-gradient(160deg, #dce8f5 0%, #c8e0ef 40%, #d4eeee 100%);
          display:flex; align-items:center; justify-content:center;
          overflow: hidden;
        }
        /* grid lines */
        .map-visual::before {
          content:'';
          position:absolute; inset:0;
          background-image:
            linear-gradient(rgba(74,144,196,0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(74,144,196,0.12) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        /* roads */
        .map-road-h {
          position:absolute; left:0; right:0; height:12px;
          background:rgba(255,255,255,0.7); border-top:1px solid rgba(74,144,196,0.2);
          border-bottom:1px solid rgba(74,144,196,0.2);
        }
        .map-road-v {
          position:absolute; top:0; bottom:0; width:12px;
          background:rgba(255,255,255,0.7); border-left:1px solid rgba(74,144,196,0.2);
          border-right:1px solid rgba(74,144,196,0.2);
        }
        .map-block {
          position:absolute; border-radius:6px;
          background:rgba(74,144,196,0.1); border:1px solid rgba(74,144,196,0.15);
        }
        .map-pin {
          position:absolute; z-index:10;
          display:flex; flex-direction:column; align-items:center;
          animation: float 3.5s ease-in-out infinite;
        }
        .map-pin-bubble {
          background:white; border-radius:20px;
          padding:14px 20px;
          box-shadow:0 12px 36px rgba(44,110,158,0.25);
          display:flex; align-items:center; gap:12px;
          border:1px solid rgba(74,144,196,0.15);
          white-space:nowrap;
        }
        .map-pin-bubble .pin-emoji { font-size:1.4rem; }
        .map-pin-bubble .pin-info { display:flex; flex-direction:column; gap:2px; }
        .map-pin-bubble .pin-name { font-family:'Playfair Display',serif; font-size:0.95rem; font-weight:700; color:var(--dark); }
        .map-pin-bubble .pin-addr { font-size:0.72rem; color:var(--gray-text); }
        .map-pin-tail {
          width:3px; height:22px;
          background:linear-gradient(to bottom, var(--blue), transparent);
          border-radius:2px;
        }
        .map-pin-dot {
          width:14px; height:14px; border-radius:50%;
          background:var(--blue-deep);
          box-shadow:0 0 0 4px rgba(44,110,158,0.25);
        }
        .map-overlay-btns {
          position:absolute; bottom:24px; right:24px;
          display:flex; flex-direction:column; gap:8px;
        }
        .map-btn {
          background:white; border:1px solid var(--gray-mid);
          border-radius:12px; padding:10px 16px;
          font-size:0.8rem; font-weight:600; color:var(--blue-deep);
          cursor:pointer; text-decoration:none;
          display:flex; align-items:center; gap:7px;
          box-shadow:0 4px 14px rgba(0,0,0,0.08);
          transition:all 0.2s; font-family:'DM Sans',sans-serif;
        }
        .map-btn:hover { transform:translateY(-1px); box-shadow:0 6px 18px rgba(0,0,0,0.12); }

        /* directions strip */
        .directions-strip {
          display:grid; grid-template-columns:repeat(3,1fr);
          border-top:1px solid var(--gray-mid);
          background:white;
        }
        .dir-item {
          padding:22px 28px;
          display:flex; align-items:center; gap:14px;
          border-right:1px solid var(--gray-mid);
        }
        .dir-item:last-child { border-right:none; }
        .dir-icon {
          width:44px; height:44px; border-radius:14px;
          background:linear-gradient(135deg,var(--blue-pale),var(--teal-pale));
          display:flex; align-items:center; justify-content:center;
          font-size:1.2rem; flex-shrink:0;
          border:1px solid rgba(74,144,196,0.12);
        }
        .dir-text { display:flex; flex-direction:column; gap:2px; }
        .dir-label { font-size:0.72rem; color:var(--gray-text); text-transform:uppercase; letter-spacing:0.07em; }
        .dir-value { font-size:0.9rem; font-weight:700; color:var(--dark); }

        /* ── FAQ ── */
        .faq-section { margin-bottom: 80px; }
        .faq-section-header { text-align:center; margin-bottom:40px; }
        .faq-section-header .eyebrow { font-size:0.76rem; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:var(--teal); display:block; margin-bottom:10px; }
        .faq-section-header h2 { font-family:'Playfair Display',serif; font-size:2rem; color:var(--dark); }
        .faq-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
        .faq-item {
          background:white; border-radius:18px;
          border:1.5px solid var(--gray-mid);
          cursor:pointer; overflow:hidden;
          transition:border-color 0.2s, box-shadow 0.2s;
        }
        .faq-item:hover { border-color:rgba(74,144,196,0.3); box-shadow:0 8px 24px rgba(44,110,158,0.08); }
        .faq-item.open { border-color:var(--blue); box-shadow:0 8px 28px rgba(44,110,158,0.1); }
        .faq-q {
          display:flex; align-items:center; justify-content:space-between;
          padding:20px 22px; gap:12px;
          font-size:0.9rem; font-weight:700; color:var(--dark);
          user-select:none;
        }
        .faq-icon {
          width:28px; height:28px; border-radius:50%;
          background:var(--blue-pale); color:var(--blue-deep);
          display:flex; align-items:center; justify-content:center;
          font-size:1.1rem; font-weight:700; flex-shrink:0;
          transition:background 0.2s, transform 0.2s;
        }
        .faq-item.open .faq-icon { background:var(--blue-deep); color:white; transform:rotate(180deg); }
        .faq-a {
          max-height:0; overflow:hidden;
          transition:max-height 0.35s ease, padding 0.25s;
        }
        .faq-item.open .faq-a { max-height:200px; }
        .faq-a p {
          padding:0 22px 20px; font-size:0.86rem;
          color:var(--gray-text); line-height:1.7; margin:0;
        }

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
        .bottom-cta-text p { color:rgba(255,255,255,0.72); font-size:1rem; line-height:1.6; max-width:460px; }
        .bottom-cta-actions { display:flex; gap:14px; flex-shrink:0; }
        .btn-primary {
          background:linear-gradient(135deg,var(--blue-deep),var(--teal));
          color:white; padding:13px 30px; border-radius:50px;
          font-size:0.9rem; font-weight:600; text-decoration:none;
          box-shadow:0 6px 20px rgba(74,144,196,0.4);
          transition:transform 0.2s, box-shadow 0.2s;
          display:inline-flex; align-items:center; gap:8px;
        }
        .btn-primary:hover { transform:translateY(-2px); box-shadow:0 10px 28px rgba(74,144,196,0.5); }
        .btn-ghost-w {
          border:1.5px solid rgba(255,255,255,0.4); color:white;
          padding:13px 26px; border-radius:50px;
          font-size:0.9rem; font-weight:600; text-decoration:none;
          transition:background 0.2s;
          display:inline-flex; align-items:center; gap:8px;
        }
        .btn-ghost-w:hover { background:rgba(255,255,255,0.1); }
        .btn-white {
          background:white; color:var(--blue-deep);
          padding:13px 30px; border-radius:50px;
          font-size:0.9rem; font-weight:700;
          text-decoration:none;
          box-shadow:0 6px 20px rgba(0,0,0,0.15);
          transition:transform 0.2s;
          display:inline-flex; align-items:center; gap:8px;
        }
        .btn-white:hover { transform:translateY(-2px); }

        /* ── TOAST ── */
        .toast {
          position:fixed; bottom:32px; left:50%; transform:translateX(-50%);
          background:var(--dark); color:white;
          border-radius:50px; padding:14px 24px;
          display:flex; align-items:center; gap:10px;
          box-shadow:0 12px 36px rgba(0,0,0,0.25);
          z-index:2000; font-size:0.9rem; font-weight:600;
          animation:toastIn 0.35s ease both;
          white-space:nowrap;
        }
        .toast-icon { font-size:1.1rem; }
        .toast-close {
          background:rgba(255,255,255,0.12); border:none; color:white;
          width:24px; height:24px; border-radius:50%; cursor:pointer;
          font-size:0.75rem; display:flex; align-items:center; justify-content:center;
          margin-left:4px;
        }

        /* ── RESPONSIVE ── */
        @media(max-width:1000px){
          .hero-inner { padding:70px 24px 90px; }
          .hero-float-card { display:none; }
          .page-body { padding:48px 24px 80px; }
          .info-cards-grid { grid-template-columns:1fr 1fr; }
          .contact-main { grid-template-columns:1fr; }
          .directions-strip { grid-template-columns:1fr; }
          .dir-item { border-right:none; border-bottom:1px solid var(--gray-mid); }
          .dir-item:last-child { border-bottom:none; }
          .bottom-cta { flex-direction:column; padding:48px 32px; text-align:center; }
          .bottom-cta-actions { justify-content:center; }
          .faq-grid { grid-template-columns:1fr; }
          .values-section { padding:52px 32px; }
        }
        @media(max-width:640px){
          .info-cards-grid { grid-template-columns:1fr; }
          .form-grid { grid-template-columns:1fr; }
          .form-group.full { grid-column:1; }
          .hero-quick-links { gap:8px; }
          .hero-quick-link { padding:8px 14px; font-size:0.8rem; }
          .toast { white-space:normal; text-align:center; border-radius:16px; left:16px; right:16px; transform:none; }
        }
      `}</style>

      {/* ── HERO ── */}
      <section className="contact-hero">
        <div className="hero-gradient" />
        <div className="hero-bg">
          <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=1400&q=80&fit=crop" alt="Veterinary clinic" />
        </div>
        <div className="hero-dots" />
        <div className="hero-deco-circle c1" />
        <div className="hero-deco-circle c2" />
        <div className="hero-deco-circle c3" />

        <div className="hero-inner">
          <div className="hero-badge">
            <div className="badge-dot" />
            We&apos;re Here for You &amp; Your Pet
          </div>
          <h1>Let&apos;s Start a<br /><em>Conversation</em></h1>
          <p>Whether it&apos;s a routine check-up, an urgent concern, or just a question — our team is always happy to hear from you. Reach out any way you like.</p>
          <div className="hero-quick-links">
            <a href="tel:+15551234567" className="hero-quick-link">📞 Call Us Now</a>
            <a href="mailto:hello@pawcare.com" className="hero-quick-link">✉️ Send an Email</a>
            <a href="/book-appointment" className="hero-quick-link">📅 Book Online</a>
            <a href="#map" className="hero-quick-link">📍 Get Directions</a>
          </div>
        </div>

        {/* floating response-time card */}
        <div className="hero-float-card">
          <div className="hfc-icon">⚡</div>
          <div className="hfc-text">
            <div className="hfc-label">Average Response Time</div>
            <div className="hfc-value">Under 2 Hours</div>
            <div className="hfc-sub">✅ Online & by phone</div>
          </div>
        </div>
      </section>

      {/* ── PAGE BODY ── */}
      <main className="page-body">

        {/* Contact Info Cards */}
        <div className="contact-info-section reveal">
          <div className="info-cards-grid">
            {[
              { icon: "📞", label: "Phone", value: "+1 (555) 123-4567", sub: "Mon–Fri 8 AM–7 PM · Sat 9–5 · Sun 10–3", cta: "Call now", href: "tel:+15551234567" },
              { icon: "✉️", label: "Email", value: "hello@pawcare.com", sub: "We reply within 2 business hours", cta: "Send email", href: "mailto:hello@pawcare.com" },
              { icon: "📍", label: "Clinic Address", value: "47 Riverside Drive, Maplewood, CA 94102", sub: "Free parking on-site · Wheelchair accessible", cta: "Get directions", href: "#map" },
              { icon: "🚨", label: "Emergency Line", value: "1-800-PAWCARE", sub: "24 hours · 7 days a week", cta: "Emergency help", href: "tel:18007292273" },
            ].map((card, i) => (
              <a key={i} href={card.href} className={`info-card reveal delay-${i + 1}`} onClick={card.href === "#map" ? (e) => { e.preventDefault(); document.getElementById("map")?.scrollIntoView({ behavior: "smooth" }); } : undefined}>
                <div className="ic-icon">{card.icon}</div>
                <div className="ic-label">{card.label}</div>
                <div className="ic-value">{card.value}</div>
                <div className="ic-sub">{card.sub}</div>
                <div className="ic-cta">{card.cta} →</div>
              </a>
            ))}
          </div>
        </div>

        {/* Main: Form + Sidebar */}
        <div className="contact-main reveal">

          {/* ── FORM PANEL ── */}
          <div className="form-panel">
            <div className="form-panel-header">
              <div className="section-eyebrow">✉️ Send a Message</div>
              <h2>How Can We Help?</h2>
              <p>Fill in the form and one of our team members will get back to you promptly. For urgent matters, please call us directly.</p>
            </div>

            {/* Subject quick-select */}
            <div className="subject-tabs">
              {[
                { id: "general", label: "💬 General Enquiry" },
                { id: "appointment", label: "📅 Book Appointment" },
                { id: "emergency", label: "🚨 Emergency" },
                { id: "records", label: "📋 Medical Records" },
                { id: "feedback", label: "⭐ Feedback" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  className={`subject-tab ${formData.subject === tab.id ? "active" : ""}`}
                  onClick={() => setFormData((p) => ({ ...p, subject: tab.id }))}
                  type="button"
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Your Name <span className="required">*</span></label>
                  <input
                    className="form-input"
                    type="text" name="name"
                    placeholder="e.g. Sarah Johnson"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address <span className="required">*</span></label>
                  <input
                    className="form-input"
                    type="email" name="email"
                    placeholder="hello@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    className="form-input"
                    type="tel" name="phone"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Your Pet&apos;s Name</label>
                  <input
                    className="form-input"
                    type="text" name="pet"
                    placeholder="e.g. Buddy, Luna, Mochi…"
                    value={formData.pet}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group full">
                  <label className="form-label">Message <span className="required">*</span></label>
                  <textarea
                    className="form-textarea"
                    name="message"
                    placeholder="Tell us how we can help. The more detail you share, the better we can assist you and your pet…"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    maxLength={600}
                  />
                  <div className="char-count">{formData.message.length} / 600</div>
                </div>
              </div>

              <div className="form-submit-row">
                <div className="form-note">🔒 Your info is private &amp; secure</div>
                <button className="btn-submit" type="submit" disabled={submitting}>
                  {submitting ? (
                    <><div className="spinner" /> Sending…</>
                  ) : (
                    <>Send Message ✉️</>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* ── SIDEBAR ── */}
          <div className="contact-sidebar reveal delay-2">

            {/* Hours Card */}
            <div className="hours-card">
              <div className="hours-card-header">
                <h3>Opening Hours</h3>
                <p>We&apos;re open 6 days and on-call 24/7</p>
              </div>
              <div className="hours-list">
                {[
                  { day: "Monday", time: "8:00 AM – 7:00 PM", today: false },
                  { day: "Tuesday", time: "8:00 AM – 7:00 PM", today: false },
                  { day: "Wednesday", time: "8:00 AM – 7:00 PM", today: false },
                  { day: "Thursday", time: "8:00 AM – 7:00 PM", today: false },
                  { day: "Friday", time: "8:00 AM – 7:00 PM", today: false },
                  { day: "Saturday", time: "9:00 AM – 5:00 PM", today: false },
                  { day: "Sunday", time: "10:00 AM – 3:00 PM", today: true },
                ].map((row) => (
                  <div key={row.day} className={`hours-row ${row.today ? "hours-today" : ""}`}>
                    <span className="hours-day">
                      {row.day}
                      {row.today && <> &nbsp;<span className="hours-badge">Today</span></>}
                    </span>
                    <span className="hours-time">{row.time}</span>
                  </div>
                ))}
                <div className="hours-row">
                  <span className="hours-day">Emergency</span>
                  <span className="hours-time emerg">24 / 7</span>
                </div>
              </div>
            </div>

            {/* Emergency Card */}
            <div className="emergency-card">
              <div className="ec-badge"><div className="ec-dot" /> Emergency Line</div>
              <h3>Need Urgent Help?</h3>
              <p>Our emergency team is on standby around the clock. Don&apos;t hesitate — call us immediately for any critical situation.</p>
              <div className="ec-number">
                <div className="ec-number-icon">📞</div>
                <div className="ec-number-text">
                  <div className="ec-number-val">1-800-PAWCARE</div>
                  <div className="ec-number-lbl">Available 24 hours · 7 days</div>
                </div>
              </div>
              <a href="tel:18007292273" className="btn-emergency">🚨 Call Emergency Line</a>
            </div>

            {/* Social Card */}
            <div className="social-card">
              <h4>Follow Along 🐾</h4>
              <div className="social-links">
                {["📘", "📸", "🐦", "▶️"].map((icon, i) => (
                  <a key={i} href="#" className="social-link" title="Social">{icon}</a>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* ── MAP SECTION ── */}
        <div className="map-section reveal" id="map">
          <div className="map-section-header">
            <span className="eyebrow">Find Us</span>
            <h2>Visit Our Clinic</h2>
          </div>

          <div className="map-container">
            {/* Stylized map visual */}
            <div className="map-visual">
              {/* Road grid */}
              <div className="map-road-h" style={{ top: "38%" }} />
              <div className="map-road-h" style={{ top: "65%" }} />
              <div className="map-road-v" style={{ left: "28%" }} />
              <div className="map-road-v" style={{ left: "58%" }} />
              <div className="map-road-v" style={{ left: "76%" }} />

              {/* City blocks */}
              {[
                { top: "12%", left: "6%", w: "180px", h: "100px" },
                { top: "12%", left: "32%", w: "140px", h: "80px" },
                { top: "12%", left: "62%", w: "100px", h: "90px" },
                { top: "12%", left: "80%", w: "130px", h: "80px" },
                { top: "45%", left: "6%", w: "160px", h: "120px" },
                { top: "45%", left: "32%", w: "130px", h: "80px" },
                { top: "45%", left: "62%", w: "100px", h: "85px" },
                { top: "72%", left: "6%", w: "160px", h: "100px" },
                { top: "72%", left: "32%", w: "140px", h: "90px" },
                { top: "72%", left: "62%", w: "120px", h: "80px" },
                { top: "72%", left: "80%", w: "110px", h: "80px" },
              ].map((b, i) => (
                <div key={i} className="map-block" style={{ top: b.top, left: b.left, width: b.w, height: b.h }} />
              ))}

              {/* Pin */}
              <div className="map-pin" style={{ top: "28%", left: "44%" }}>
                <div className="map-pin-bubble">
                  <div className="pin-emoji">🐾</div>
                  <div className="pin-info">
                    <div className="pin-name">PawCare Veterinary</div>
                    <div className="pin-addr">47 Riverside Drive, Maplewood</div>
                  </div>
                </div>
                <div className="map-pin-tail" />
                <div className="map-pin-dot" />
              </div>

              {/* Buttons overlay */}
              <div className="map-overlay-btns">
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="map-btn">
                  🗺️ Open in Maps
                </a>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="map-btn">
                  🚗 Get Directions
                </a>
              </div>
            </div>

            {/* Directions strip */}
            <div className="directions-strip">
              <div className="dir-item">
                <div className="dir-icon">🚗</div>
                <div className="dir-text">
                  <div className="dir-label">By Car</div>
                  <div className="dir-value">Free on-site parking · EV charging</div>
                </div>
              </div>
              <div className="dir-item">
                <div className="dir-icon">🚌</div>
                <div className="dir-text">
                  <div className="dir-label">By Transit</div>
                  <div className="dir-value">Bus 42 · Riverside Stop (3 min walk)</div>
                </div>
              </div>
              <div className="dir-item">
                <div className="dir-icon">♿</div>
                <div className="dir-text">
                  <div className="dir-label">Accessibility</div>
                  <div className="dir-value">Fully wheelchair &amp; stroller accessible</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="faq-section reveal">
          <div className="faq-section-header">
            <span className="eyebrow">Common Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-grid">
            {faqs.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>

        {/* ── BOTTOM CTA ── */}
        <div className="bottom-cta reveal">
          <div className="bottom-cta-text">
            <h2>Ready for Your Pet&apos;s Next Visit?</h2>
            <p>Booking takes less than 2 minutes. Choose your preferred specialist, pick a time, and we&apos;ll take care of the rest.</p>
          </div>
          <div className="bottom-cta-actions">
            <a href="/book-appointment" className="btn-white" style={{ whiteSpace: "nowrap" }}>📅 Book Appointment</a>
            <a href="tel:+15551234567" className="btn-ghost-w" style={{ whiteSpace: "nowrap" }}>📞 Call Us</a>
          </div>
        </div>

      </main>

      {/* ── TOAST ── */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
		<Footer />
    </>
  );
}