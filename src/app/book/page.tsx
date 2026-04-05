"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import styles from "./page.module.css";

type PetType = "Dog" | "Cat" | "Bird" | "Rabbit";

type ServiceOption = {
	id: string;
	name: string;
	price: number;
	icon: string;
	description: string;
};

type VetOption = {
	name: string;
	role: string;
	rating: string;
	photo: string;
};

const petOptions: Array<{ type: PetType; icon: string; image: string }> = [
	{
		type: "Dog",
		icon: "🐕",
		image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&q=80&fit=crop",
	},
	{
		type: "Cat",
		icon: "🐈",
		image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&q=80&fit=crop",
	},
	{
		type: "Bird",
		icon: "🐦",
		image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=200&q=80&fit=crop",
	},
	{
		type: "Rabbit",
		icon: "🐇",
		image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=200&q=80&fit=crop",
	},
];

const serviceOptions: ServiceOption[] = [
	{ id: "wellness", name: "Wellness Exam", price: 45, icon: "🩺", description: "Full health check-up" },
	{ id: "vaccination", name: "Vaccination", price: 35, icon: "💉", description: "Core and lifestyle vaccines" },
	{ id: "dental", name: "Dental Cleaning", price: 120, icon: "🦷", description: "Full oral hygiene care" },
	{ id: "grooming", name: "Grooming", price: 55, icon: "✂️", description: "Bath, trim and nail care" },
	{ id: "labs", name: "Lab Tests", price: 80, icon: "🔬", description: "Blood work and diagnostics" },
	{ id: "surgery", name: "Surgery Consult", price: 65, icon: "🏥", description: "Pre-op consultation" },
];

const vetOptions: VetOption[] = [
	{
		name: "Dr. James Hartley",
		role: "Chief Vet · General",
		rating: "⭐ 4.9",
		photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&q=80&fit=crop&crop=face",
	},
	{
		name: "Dr. Sarah Chen",
		role: "Surgeon · Ortho",
		rating: "⭐ 4.8",
		photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&q=80&fit=crop&crop=face",
	},
	{
		name: "Dr. Marcus Reid",
		role: "Dental Specialist",
		rating: "⭐ 4.9",
		photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&q=80&fit=crop&crop=face",
	},
	{
		name: "Dr. Priya Nair",
		role: "Emergency · Critical",
		rating: "⭐ 5.0",
		photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&q=80&fit=crop&crop=face",
	},
];

const timeSlots = [
	{ time: "9:00 AM", status: "Available", full: false },
	{ time: "9:30 AM", status: "Available", full: false },
	{ time: "10:00 AM", status: "Full", full: true },
	{ time: "10:30 AM", status: "Available", full: false },
	{ time: "11:00 AM", status: "2 left", full: false },
	{ time: "11:30 AM", status: "Full", full: true },
	{ time: "2:00 PM", status: "Available", full: false },
	{ time: "2:30 PM", status: "Available", full: false },
	{ time: "3:00 PM", status: "Available", full: false },
	{ time: "3:30 PM", status: "Full", full: true },
	{ time: "4:00 PM", status: "Available", full: false },
	{ time: "4:30 PM", status: "1 left", full: false },
];

const monthNames = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];

function formatDate(date: Date) {
	return `${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export default function BookPage() {
	const [step, setStep] = useState(1);
	const [showSuccess, setShowSuccess] = useState(false);
	const [refNo, setRefNo] = useState("");

	const [petType, setPetType] = useState<PetType>("Dog");
	const [serviceId, setServiceId] = useState(serviceOptions[0].id);
	const [selectedDate, setSelectedDate] = useState("");
	const [selectedTime, setSelectedTime] = useState("");
	const [selectedVet, setSelectedVet] = useState(vetOptions[0].name);

	const [petName, setPetName] = useState("");
	const [petBreed, setPetBreed] = useState("");
	const [petAge, setPetAge] = useState("");
	const [petWeight, setPetWeight] = useState("");

	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [source, setSource] = useState("");
	const [notes, setNotes] = useState("");
	const [agreeTerms, setAgreeTerms] = useState(false);

	const [monthView, setMonthView] = useState(new Date(2026, 2, 1));
	const [errors, setErrors] = useState<Record<string, string>>({});

	const selectedService =
		serviceOptions.find((service) => service.id === serviceId) ?? serviceOptions[0];

	const summaryPet = petName ? `${petName} (${petType})` : petType;

	const selectedPetImage =
		petOptions.find((pet) => pet.type === petType)?.image ?? petOptions[0].image;

	const calendarCells = useMemo(() => {
		const year = monthView.getFullYear();
		const month = monthView.getMonth();
		const firstDay = new Date(year, month, 1).getDay();
		const daysInMonth = new Date(year, month + 1, 0).getDate();
		const today = new Date();
		today.setHours(0, 0, 0, 0);

		const cells: Array<{
			key: string;
			date: Date | null;
			label: number | "";
			inactive?: boolean;
			past?: boolean;
			unavailable?: boolean;
			today?: boolean;
			selected?: boolean;
		}> = [];

		for (let i = 0; i < firstDay; i += 1) {
			cells.push({ key: `empty-${i}`, date: null, label: "", inactive: true });
		}

		for (let d = 1; d <= daysInMonth; d += 1) {
			const date = new Date(year, month, d);
			const normalized = new Date(date);
			normalized.setHours(0, 0, 0, 0);
			const dateText = formatDate(date);
			const isPast = normalized < today;
			const isUnavailable = date.getDay() === 0;

			cells.push({
				key: dateText,
				date,
				label: d,
				past: isPast,
				unavailable: isUnavailable,
				today: date.toDateString() === today.toDateString(),
				selected: selectedDate === dateText,
			});
		}

		return cells;
	}, [monthView, selectedDate]);

	function validateStep(currentStep: number) {
		if (currentStep === 2) {
			if (!selectedDate) {
				alert("Please select a date.");
				return false;
			}
			if (!selectedTime) {
				alert("Please select a time slot.");
				return false;
			}
		}

		if (currentStep === 3) {
			const nextErrors: Record<string, string> = {};
			if (!firstName.trim()) nextErrors.firstName = "Please enter your first name";
			if (!lastName.trim()) nextErrors.lastName = "Please enter your last name";
			if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
				nextErrors.email = "Please enter a valid email";
			}
			if (phone.trim().length < 7) {
				nextErrors.phone = "Please enter a valid phone number";
			}
			setErrors(nextErrors);
			return Object.keys(nextErrors).length === 0;
		}

		if (currentStep === 4 && !agreeTerms) {
			alert("Please agree to the Terms & Conditions to confirm your booking.");
			return false;
		}

		return true;
	}

	function onNext() {
		if (!validateStep(step)) {
			return;
		}

		if (step === 4) {
			setRefNo(`PC-${Math.floor(Math.random() * 90000 + 10000)}`);
			setShowSuccess(true);
			return;
		}

		setStep((prev) => Math.min(prev + 1, 4));
	}

	function onBack() {
		setStep((prev) => Math.max(prev - 1, 1));
	}

	function resetForm() {
		setStep(1);
		setShowSuccess(false);
		setRefNo("");
		setSelectedDate("");
		setSelectedTime("");
		setErrors({});
		setAgreeTerms(false);
	}

	return (
		<>
			<Navbar />
			<main className={styles.page}>
				<section className={styles.pageHero}>
					<div className={styles.heroLeft}>
						<div className={styles.heroBreadcrumb}>
							<Link href="/">Home</Link>
							<span>›</span>
							<span className={styles.heroCurrent}>Book Appointment</span>
						</div>
						<h1>
							Book Your Pet&apos;s
							<br />
							<em>Appointment</em> Online
						</h1>
						<p>
							Schedule a visit in under 2 minutes. Choose service, date, time, and
							vet in one simple flow.
						</p>
					</div>
					<div className={styles.heroRight}>
						<div className={styles.trustPill}>
							<div className={styles.icon}>⚡</div>
							<div className={styles.val}>2 min</div>
							<div className={styles.lbl}>To Book</div>
						</div>
						<div className={styles.trustPill}>
							<div className={styles.icon}>✅</div>
							<div className={styles.val}>100%</div>
							<div className={styles.lbl}>Confirmed</div>
						</div>
						<div className={styles.trustPill}>
							<div className={styles.icon}>🔔</div>
							<div className={styles.val}>SMS</div>
							<div className={styles.lbl}>Reminder</div>
						</div>
					</div>
				</section>

				<div className={styles.mainWrap}>
					<div className={styles.formCard}>
						{!showSuccess ? (
							<>
								<div className={styles.stepsBar}>
									<div className={styles.stepsTrack}>
										{[
											"Pet & Service",
											"Date & Time",
											"Your Details",
											"Confirm",
										].map((label, index) => {
											const position = index + 1;
											return (
												<div key={label} className={styles.stepBlock}>
													<div
														className={`${styles.stepItem} ${
															step === position ? styles.active : ""
														} ${step > position ? styles.done : ""}`.trim()}
													>
														<div className={styles.stepNum}>{position}</div>
														<div className={styles.stepLabel}>{label}</div>
													</div>
													{position < 4 ? (
														<div
															className={`${styles.stepConnector} ${
																step > position ? styles.done : ""
															}`.trim()}
														/>
													) : null}
												</div>
											);
										})}
									</div>
								</div>

								<div className={styles.progressIndicator}>
									{[1, 2, 3, 4].map((dot) => (
										<div
											key={dot}
											className={`${styles.progDot} ${
												step === dot
													? styles.active
													: step > dot
														? styles.done
														: styles.inactive
											}`.trim()}
										/>
									))}
								</div>

								<div className={styles.formBody}>
									<div className={`${styles.formPanel} ${step === 1 ? styles.active : ""}`.trim()}>
										<h2 className={styles.panelTitle}>Your Pet & Service</h2>
										<p className={styles.panelSub}>Tell us about your pet and service.</p>

										<div className={styles.sectionLabel}>Select Pet Type</div>
										<div className={styles.petGrid}>
											{petOptions.map((pet) => (
												<button
													type="button"
													key={pet.type}
													onClick={() => setPetType(pet.type)}
													className={`${styles.petBtn} ${petType === pet.type ? styles.selected : ""}`.trim()}
												>
													<Image src={pet.image} alt={pet.type} width={52} height={52} />
													<span>{pet.icon} {pet.type}</span>
												</button>
											))}
										</div>

										<div className={styles.formGrid}>
											<div className={styles.field}>
												<label>Pet&apos;s Name</label>
												<input value={petName} onChange={(e) => setPetName(e.target.value)} placeholder="e.g. Max" />
											</div>
											<div className={styles.field}>
												<label>Breed</label>
												<input value={petBreed} onChange={(e) => setPetBreed(e.target.value)} placeholder="e.g. Golden Retriever" />
											</div>
											<div className={styles.field}>
												<label>Age</label>
												<input value={petAge} onChange={(e) => setPetAge(e.target.value)} placeholder="e.g. 3 years" />
											</div>
											<div className={styles.field}>
												<label>Weight (optional)</label>
												<input value={petWeight} onChange={(e) => setPetWeight(e.target.value)} placeholder="e.g. 12 kg" />
											</div>
										</div>

										<div className={styles.sectionLabel}>Select Service</div>
										<div className={styles.serviceGrid}>
											{serviceOptions.map((service) => (
												<button
													type="button"
													key={service.id}
													onClick={() => setServiceId(service.id)}
													className={`${styles.svcBtn} ${serviceId === service.id ? styles.selected : ""}`.trim()}
												>
													<div className={styles.svcIcon}>{service.icon}</div>
													<div className={styles.svcText}>
														<h4>{service.name}</h4>
														<p>{service.description}</p>
													</div>
												</button>
											))}
										</div>
									</div>

									<div className={`${styles.formPanel} ${step === 2 ? styles.active : ""}`.trim()}>
										<h2 className={styles.panelTitle}>Pick a Date & Time</h2>
										<p className={styles.panelSub}>Choose your preferred appointment slot.</p>

										<div className={styles.sectionLabel}>Select Date</div>
										<div className={styles.calendarWrap}>
											<div className={styles.calHeader}>
												<h3>{monthNames[monthView.getMonth()]} {monthView.getFullYear()}</h3>
												<div className={styles.calNav}>
													<button type="button" onClick={() => setMonthView(new Date(monthView.getFullYear(), monthView.getMonth() - 1, 1))}>‹</button>
													<button type="button" onClick={() => setMonthView(new Date(monthView.getFullYear(), monthView.getMonth() + 1, 1))}>›</button>
												</div>
											</div>
											<div className={styles.calGrid}>
												<div className={styles.calDaysHeader}>
													<span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
												</div>
												<div className={styles.calDates}>
													{calendarCells.map((cell) => {
														const className = `${styles.calDay} ${cell.inactive ? styles.inactive : ""} ${cell.past ? styles.past : ""} ${cell.unavailable ? styles.unavailable : ""} ${cell.today ? styles.today : ""} ${cell.selected ? styles.selected : ""}`.trim();
														return (
															<button
																type="button"
																key={cell.key}
																className={className}
																onClick={() => {
																	if (!cell.date || cell.past || cell.unavailable) return;
																	setSelectedDate(formatDate(cell.date));
																}}
															>
																{cell.label}
															</button>
														);
													})}
												</div>
											</div>
										</div>

										<div className={styles.sectionLabel}>Select Time Slot</div>
										<div className={styles.timeGrid}>
											{timeSlots.map((slot) => (
												<button
													type="button"
													key={slot.time}
													disabled={slot.full}
													onClick={() => setSelectedTime(slot.time)}
													className={`${styles.timeSlot} ${slot.full ? styles.full : ""} ${selectedTime === slot.time ? styles.selected : ""}`.trim()}
												>
													{slot.time}
													<span className={styles.timeStatus}>{slot.status}</span>
												</button>
											))}
										</div>

										<div className={styles.sectionLabel}>Preferred Veterinarian</div>
										<div className={styles.vetGrid}>
											{vetOptions.map((vet) => (
												<button
													type="button"
													key={vet.name}
													onClick={() => setSelectedVet(vet.name)}
													className={`${styles.vetBtn} ${selectedVet === vet.name ? styles.selected : ""}`.trim()}
												>
													<Image src={vet.photo} alt={vet.name} width={48} height={48} className={styles.vetPhoto} />
													<div className={styles.vetInfo}>
														<h4>{vet.name}</h4>
														<p>{vet.role}</p>
													</div>
													<div className={styles.vetBadge}>{vet.rating}</div>
												</button>
											))}
										</div>
									</div>

									<div className={`${styles.formPanel} ${step === 3 ? styles.active : ""}`.trim()}>
										<h2 className={styles.panelTitle}>Your Contact Details</h2>
										<p className={styles.panelSub}>We&apos;ll send confirmation and reminders here.</p>

										<div className={styles.formGrid}>
											<div className={styles.field}>
												<label>First Name</label>
												<input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="John" />
												{errors.firstName ? <span className={styles.error}>{errors.firstName}</span> : null}
											</div>
											<div className={styles.field}>
												<label>Last Name</label>
												<input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Smith" />
												{errors.lastName ? <span className={styles.error}>{errors.lastName}</span> : null}
											</div>
										</div>

										<div className={styles.formGrid}>
											<div className={styles.field}>
												<label>Email Address</label>
												<input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" />
												{errors.email ? <span className={styles.error}>{errors.email}</span> : null}
											</div>
											<div className={styles.field}>
												<label>Phone Number</label>
												<input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" />
												{errors.phone ? <span className={styles.error}>{errors.phone}</span> : null}
											</div>
										</div>

										<div className={`${styles.formGrid} ${styles.fullWidth}`}>
											<div className={styles.field}>
												<label>How Did You Hear About Us?</label>
												<select value={source} onChange={(e) => setSource(e.target.value)}>
													<option value="">Select an option...</option>
													<option>Google Search</option>
													<option>Social Media</option>
													<option>Friend / Referral</option>
													<option>Walked Past the Clinic</option>
													<option>Other</option>
												</select>
											</div>
										</div>

										<div className={`${styles.formGrid} ${styles.fullWidth}`}>
											<div className={styles.field}>
												<label>Additional Notes (Optional)</label>
												<textarea
													placeholder="Any concerns or special requests..."
													value={notes}
													onChange={(e) => setNotes(e.target.value)}
												/>
											</div>
										</div>
									</div>

									<div className={`${styles.formPanel} ${step === 4 ? styles.active : ""}`.trim()}>
										<h2 className={styles.panelTitle}>Review & Confirm</h2>
										<p className={styles.panelSub}>Double-check all details before confirming.</p>

										<div className={styles.reviewBox}>
											<div className={styles.reviewGrid}>
												<div>
													<div className={styles.sectionLabel}>🐾 Pet Details</div>
													<div className={styles.confirmItem}><span className={styles.ciKey}>Name</span><span className={styles.ciVal}>{petName || "—"}</span></div>
													<div className={styles.confirmItem}><span className={styles.ciKey}>Type</span><span className={styles.ciVal}>{petType}</span></div>
													<div className={styles.confirmItem}><span className={styles.ciKey}>Service</span><span className={styles.ciVal}>{selectedService.name}</span></div>
												</div>
												<div>
													<div className={styles.sectionLabel}>📅 Appointment</div>
													<div className={styles.confirmItem}><span className={styles.ciKey}>Date</span><span className={styles.ciVal}>{selectedDate || "—"}</span></div>
													<div className={styles.confirmItem}><span className={styles.ciKey}>Time</span><span className={styles.ciVal}>{selectedTime || "—"}</span></div>
													<div className={styles.confirmItem}><span className={styles.ciKey}>Vet</span><span className={styles.ciVal}>{selectedVet}</span></div>
												</div>
											</div>
											<div className={styles.reviewSection}>
												<div className={styles.sectionLabel}>👤 Your Info</div>
												<div className={styles.reviewGrid}>
													<div className={styles.confirmItem}><span className={styles.ciKey}>Name</span><span className={styles.ciVal}>{`${firstName} ${lastName}`.trim() || "—"}</span></div>
													<div className={styles.confirmItem}><span className={styles.ciKey}>Email</span><span className={styles.ciVal}>{email || "—"}</span></div>
													<div className={styles.confirmItem}><span className={styles.ciKey}>Phone</span><span className={styles.ciVal}>{phone || "—"}</span></div>
												</div>
											</div>
										</div>

										<div className={styles.noteBox}>
											<span style={{ fontSize: "1.5rem" }}>💳</span>
											<div>
												<div style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: "3px" }}>Payment at Clinic</div>
												<div style={{ fontSize: "0.8rem", color: "#6b7f8e" }}>No payment needed now. Pay in person at your visit.</div>
											</div>
										</div>

										<div className={styles.terms}>
											<input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} />
											<label>
												I agree to the <a href="#">Terms & Conditions</a> and <a href="#">Cancellation Policy</a>.
											</label>
										</div>
									</div>

									<div className={styles.formActions}>
										<button
											type="button"
											className={styles.btnBack}
											onClick={onBack}
											style={{ visibility: step > 1 ? "visible" : "hidden" }}
										>
											← Back
										</button>
										<button type="button" className={styles.btnNext} onClick={onNext}>
											{step === 4 ? "✓ Confirm Appointment" : "Continue"} <span>→</span>
										</button>
									</div>
								</div>
							</>
						) : (
							<div className={`${styles.successScreen} ${styles.active}`.trim()}>
								<div className={styles.successCheck}>✓</div>
								<h2>Appointment Booked! 🎉</h2>
								<p>Your appointment has been confirmed. A confirmation SMS and email have been sent.</p>
								<div className={styles.reviewBox} style={{ maxWidth: "420px", margin: "0 auto 32px" }}>
									<div className={styles.confirmItem}><span className={styles.ciKey}>Pet</span><span className={styles.ciVal}>{summaryPet}</span></div>
									<div className={styles.confirmItem}><span className={styles.ciKey}>Service</span><span className={styles.ciVal}>{selectedService.name}</span></div>
									<div className={styles.confirmItem}><span className={styles.ciKey}>Date</span><span className={styles.ciVal}>{selectedDate}</span></div>
									<div className={styles.confirmItem}><span className={styles.ciKey}>Time</span><span className={styles.ciVal}>{selectedTime}</span></div>
									<div className={styles.confirmItem}><span className={styles.ciKey}>Vet</span><span className={styles.ciVal}>{selectedVet}</span></div>
									<div className={styles.confirmItem}><span className={styles.ciKey}>Ref #</span><span className={styles.ciVal} style={{ color: "#2c6e9e" }}>{refNo}</span></div>
								</div>
								<div className={styles.successActions}>
									<button type="button" className={styles.btnNext} onClick={() => window.print()}>🖨️ Print Confirmation</button>
									<button type="button" className={styles.btnOutline} onClick={resetForm}>📅 Book Another</button>
								</div>
							</div>
						)}
					</div>

					<aside className={styles.sidebar}>
						<div className={styles.summaryCard}>
							<div className={styles.summaryHeader}>
								<h3>Booking Summary</h3>
								<p>Your appointment at a glance</p>
							</div>
							<div className={styles.summaryPhoto}>
								<Image src={selectedPetImage} alt="Selected pet" fill sizes="400px" />
								<div className={styles.summaryPhotoOverlay} />
								<div className={styles.summaryPhotoText}>{petType} Appointment — PawCare</div>
							</div>
							<div className={styles.summaryBody}>
								<div className={styles.summaryRow}><div className={styles.srLabel}>🐾 Pet</div><div className={styles.srValue}>{summaryPet}</div></div>
								<div className={styles.summaryRow}><div className={styles.srLabel}>🩺 Service</div><div className={styles.srValue}>{selectedService.name}</div></div>
								<div className={styles.summaryRow}><div className={styles.srLabel}>📅 Date</div><div className={`${styles.srValue} ${selectedDate ? "" : styles.pending}`.trim()}>{selectedDate || "Not selected"}</div></div>
								<div className={styles.summaryRow}><div className={styles.srLabel}>🕐 Time</div><div className={`${styles.srValue} ${selectedTime ? "" : styles.pending}`.trim()}>{selectedTime || "Not selected"}</div></div>
								<div className={styles.summaryRow}><div className={styles.srLabel}>👨‍⚕️ Vet</div><div className={styles.srValue}>{selectedVet}</div></div>
								<div className={styles.summaryTotal}>
									<div>
										<div className={styles.stLabel}>Consultation Fee</div>
										<div className={styles.stNote}>Pay at clinic · No deposit needed</div>
									</div>
									<div className={styles.stPrice}>${selectedService.price}</div>
								</div>
							</div>
						</div>

						<div className={styles.infoCard}>
							<h4>🏥 Clinic Information</h4>
							<div className={styles.infoItem}>📍 123 Paw Street, Downtown City</div>
							<div className={styles.infoItem}>🕐 Mon-Sat: 8:00 AM - 8:00 PM</div>
							<div className={styles.infoItem}>📞 +1 (555) 123-4567</div>
							<div className={styles.infoItem}>🅿️ Free parking available on-site</div>
							<div className={styles.infoItem}>♿ Wheelchair and stroller accessible</div>
						</div>

						<div className={styles.emergencyPill}>
							<div className={styles.epIcon}>🚑</div>
							<div className={styles.epText}>
								<h5>Emergency? Call Now</h5>
								<p>24/7 emergency line: <a href="tel:+15551234567">+1 (555) 999-0000</a></p>
							</div>
						</div>
					</aside>
				</div>
			</main>
		</>
	);
}
