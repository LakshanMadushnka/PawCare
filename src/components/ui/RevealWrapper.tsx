"use client";

import type { CSSProperties } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type RevealWrapperProps = {
	children: React.ReactNode;
	className?: string;
	style?: CSSProperties;
};

export function RevealWrapper({
	children,
	className = "",
	style,
}: RevealWrapperProps) {
	const { ref, isVisible } = useScrollReveal();

	return (
		<div
			ref={ref}
			className={`reveal ${isVisible ? "visible" : ""} ${className}`.trim()}
			style={style}
		>
			{children}
		</div>
	);
}
