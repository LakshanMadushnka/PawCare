import Link from "next/link";

type ButtonProps = {
	href: string;
	children: React.ReactNode;
	className: string;
};

export function Button({ href, children, className }: ButtonProps) {
	return (
		<Link href={href} className={className}>
			{children}
		</Link>
	);
}
