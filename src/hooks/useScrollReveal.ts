"use client";

import { useEffect, useRef, useState } from "react";

type UseScrollRevealOptions = {
	threshold?: number;
	rootMargin?: string;
};

export function useScrollReveal(options?: UseScrollRevealOptions) {
	const { threshold = 0.12, rootMargin = "0px" } = options ?? {};
	const ref = useRef<HTMLDivElement | null>(null);
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		if (!ref.current || isVisible) {
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				const [entry] = entries;
				if (entry?.isIntersecting) {
					setIsVisible(true);
					observer.disconnect();
				}
			},
			{ threshold, rootMargin },
		);

		observer.observe(ref.current);

		return () => observer.disconnect();
	}, [isVisible, rootMargin, threshold]);

	return { ref, isVisible };
}
