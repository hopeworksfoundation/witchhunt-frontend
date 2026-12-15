import type { ReactNode } from "react";

interface SectionHeadingProps {
	eyebrow?: string;
	title: string;
	subtitle?: string;
	align?: "center" | "left";
	tone?: "light" | "ink";
	children?: ReactNode;
}

export function SectionHeading({
	eyebrow,
	title,
	subtitle,
	align = "center",
	tone = "light",
	children,
}: SectionHeadingProps) {
	const isInk = tone === "ink";
	return (
		<header
			className={[
				"mb-12 max-w-3xl",
				align === "center" ? "mx-auto text-center" : "text-left",
			].join(" ")}
		>
			{eyebrow ? (
				<p
					className={[
						"eyebrow mb-4",
						isInk ? "text-brand-pink" : "text-primary",
					].join(" ")}
				>
					<span className="h-px w-6 bg-current" aria-hidden="true" />
					{eyebrow}
				</p>
			) : null}
			<h2 className="text-3xl font-extrabold sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
				<span className="gradient-text">{title}</span>
			</h2>
			{subtitle ? (
				<p
					className={[
						"mt-4 text-base leading-relaxed",
						isInk ? "text-on-ink-muted" : "text-muted-foreground",
					].join(" ")}
				>
					{subtitle}
				</p>
			) : null}
			{children}
		</header>
	);
}
