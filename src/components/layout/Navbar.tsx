"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";

export function Navbar() {
	const pathname = usePathname();
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const [hash, setHash] = useState("");

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 50);
		window.addEventListener("scroll", onScroll);
		onScroll();
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		const onResize = () => {
			if (window.innerWidth > 900) {
				setMenuOpen(false);
			}
		};

		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);

	useEffect(() => {
		const syncHash = () => setHash(window.location.hash || "");
		syncHash();
		window.addEventListener("hashchange", syncHash);
		return () => window.removeEventListener("hashchange", syncHash);
	}, []);

	const isLinkActive = (href: string) => {
		if (href === "/") {
			return pathname === "/" && (hash === "" || hash === "#");
		}

		if (href.startsWith("/#")) {
			return pathname === "/" && hash === href.slice(1);
		}

		return pathname === href || pathname.startsWith(`${href}/`);
	};

	return (
		<nav className={`site-nav ${scrolled ? "scrolled" : ""}`.trim()}>
			<Link href="/" className="logo">
				<span className="logo-icon">🐾</span>
				PawCare
			</Link>

			<button
				type="button"
				className="menu-toggle"
				onClick={() => setMenuOpen((prev) => !prev)}
				aria-expanded={menuOpen}
				aria-label="Toggle navigation menu"
			>
				☰
			</button>

			<ul className="nav-links">
				{NAV_LINKS.map((link) => (
					<li key={link.href}>
						<Link
							href={link.href}
							className={isLinkActive(link.href) ? "active" : undefined}
						>
							{link.label}
						</Link>
					</li>
				))}
			</ul>

			<Link href="/book" className="nav-btn">
				Book Appointment →
			</Link>

			<div className={`mobile-menu ${menuOpen ? "open" : ""}`.trim()}>
				<ul>
					{NAV_LINKS.map((link) => (
						<li key={link.href}>
							<Link
								href={link.href}
								onClick={() => setMenuOpen(false)}
								className={isLinkActive(link.href) ? "active" : undefined}
							>
								{link.label}
							</Link>
						</li>
					))}
				</ul>
				<Link href="/book" className="nav-btn" onClick={() => setMenuOpen(false)}>
					Book Appointment →
				</Link>
			</div>
		</nav>
	);
}
