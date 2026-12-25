import { ArrowUpRight, Calendar, Play, Trophy, Users } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useEdition } from "@/configs/editions-config";
import { cn } from "@/lib/utils";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS =
	"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2";

/** Fades content in once, the first time it scrolls into view. */
const Reveal = ({
	children,
	className,
	delay = 0,
}: {
	children: ReactNode;
	className?: string;
	delay?: number;
}) => {
	const ref = useRef<HTMLDivElement>(null);
	const [shown, setShown] = useState(false);

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				setShown(true);
				observer.disconnect();
			},
			{ rootMargin: "0px 0px -10% 0px" },
		);
		if (ref.current) observer.observe(ref.current);
		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			style={{ transitionDelay: `${delay}ms` }}
			className={cn(
				"motion-safe:transition-[opacity,transform] motion-safe:duration-700",
				EASE,
				!shown && "motion-safe:translate-y-4 motion-safe:opacity-0",
				className,
			)}
		>
			{children}
		</div>
	);
};

/** Sticky in-page navigation that highlights the section being read. */
const SectionNav = ({ items }: { items: { id: string; title: string }[] }) => {
	const [active, setActive] = useState("");

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) setActive(entry.target.id);
				});
			},
			{ rootMargin: "-30% 0px -65% 0px" },
		);
		items.forEach(({ id }) => {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		});
		return () => observer.disconnect();
	}, [items]);

	return (
		<nav
			aria-label="On this page"
			className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md"
		>
			<ul className="shell flex gap-7 overflow-x-auto px-5 md:px-8">
				{items.map(({ id, title }) => (
					<li key={id} className="shrink-0">
						<a
							href={`#${id}`}
							aria-current={active === id ? "location" : undefined}
							className={cn(
								"block border-b-2 py-4 text-sm font-medium transition-colors duration-300",
								active === id
									? "border-brand-pink text-foreground"
									: "border-transparent text-muted-foreground hover:text-foreground",
								FOCUS,
							)}
						>
							{title}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
};

/** Source Serif 4: a free serif close in feel to Claude's. Applies to this page only. */
const FONT_CSS = `
@import url("https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700&display=swap");
.edition-page, .edition-page * { font-family: "Source Serif 4", Georgia, serif; }
`;

const Glow = ({ className }: { className: string }) => (
	<span
		className={cn(
			"pointer-events-none absolute rounded-full blur-[120px]",
			className,
		)}
		aria-hidden="true"
	/>
);

const Section = ({
	id,
	title,
	children,
	dark,
}: {
	id: string;
	title: string;
	children: ReactNode;
	dark?: boolean;
}) => (
	<section
		id={id}
		className={cn(
			"section-pad relative scroll-mt-14 overflow-hidden",
			dark && "surface-ink",
		)}
	>
		{dark && <Glow className="-right-40 top-0 size-[30rem] bg-brand-pink/15" />}
		<div className="shell relative px-5 md:px-8">
			<Reveal className="mb-12 flex flex-col items-center text-center md:mb-16">
				<h2
					className={cn(
						"text-3xl font-semibold tracking-tight md:text-5xl",
						dark ? "text-on-ink" : "text-foreground",
					)}
				>
					{title}
				</h2>
				<span
					className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-brand via-brand-pink to-brand-orange"
					aria-hidden="true"
				/>
			</Reveal>
			{children}
		</div>
	</section>
);

/** Counts up to the number inside a value such as "500+" when it first appears. */
const CountUp = ({ value }: { value: string }) => {
	const ref = useRef<HTMLSpanElement>(null);
	const [text, setText] = useState(value);

	useEffect(() => {
		const match = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
		if (
			!match ||
			!ref.current ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		)
			return;
		const [, prefix, digits, suffix] = match;
		const target = Number(digits.replace(/,/g, ""));
		let frame = 0;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			const start = performance.now();
			const tick = (now: number) => {
				const t = Math.min(Math.max((now - start) / 1400, 0), 1);
				setText(
					t === 1
						? value
						: `${prefix}${Math.round(target * (1 - (1 - t) ** 3))}${suffix}`,
				);
				if (t < 1) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		});
		observer.observe(ref.current);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [value]);

	return <span ref={ref}>{text}</span>;
};

export const PastEditionsPage = () => {
	const edition = useEdition();
	if (!edition) return null;

	const titles = edition.sectionTitles;
	const nav = (
		["stats", "journey", "results", "partners", "recordings"] as const
	)
		.map((id) => ({ id, title: titles[id] }))
		.filter(({ id }) => id !== "journey" || edition.journey.length > 0);

	return (
		<div className="edition-page">
			<style>{FONT_CSS}</style>
			<header className="surface-ink section-pad">
				<div className="shell grid items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.3fr_1fr]">
					<div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-1000">
						<p className="mb-5 text-sm font-medium text-brand-pink">
							Past editions
						</p>
						<h1 className="text-balance text-5xl font-semibold leading-[1.1] tracking-tight text-on-ink md:text-7xl">
							{edition.title}
						</h1>
						<p className="mt-7 max-w-xl text-lg leading-relaxed text-on-ink-muted">
							{edition.summary}
						</p>
					</div>
					<div className="flex justify-center motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-1000">
						<img
							src={edition.photo}
							alt={`${edition.title} event`}
							className="max-h-96 w-full object-contain"
						/>
					</div>
				</div>
			</header>

			<SectionNav items={nav} />

			<Section id="stats" title={titles.stats}>
				<dl className="grid grid-cols-2 gap-4 md:grid-cols-5">
					{edition.stats.map(([value, label], i) => (
						<Reveal
							key={label}
							delay={i * 80}
							className="max-md:last:odd:col-span-2"
						>
							<div className="card-base card-hover flex h-full flex-col-reverse justify-end overflow-hidden p-6 text-center">
								<dt className="mt-2 text-sm text-muted-foreground">{label}</dt>
								<dd className="text-4xl font-semibold tabular-nums tracking-tight text-primary md:text-5xl">
									<CountUp value={String(value)} />
								</dd>
							</div>
						</Reveal>
					))}
				</dl>
			</Section>

			{edition.journey.length > 0 && (
				<Section id="journey" title={titles.journey} dark>
					<ol className="relative mx-auto max-w-5xl">
						<span
							className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-brand via-brand-pink to-brand-orange md:left-1/2"
							aria-hidden="true"
						/>
						{edition.journey.map(([date, step], i) => (
							<li
								key={step}
								className="relative pb-8 pl-12 last:pb-0 md:grid md:grid-cols-2 md:gap-20 md:pl-0"
							>
								<span
									className="absolute left-0 top-5 flex size-8 items-center justify-center rounded-full bg-brand-pink text-primary-foreground shadow-lg md:left-1/2 md:-translate-x-1/2"
									aria-hidden="true"
								>
									<Calendar className="size-4" />
								</span>
								<Reveal
									className={cn(i % 2 ? "md:col-start-2" : "md:text-right")}
								>
									<div className="card-glass p-6">
										<p className="text-sm font-semibold text-brand-pink">
											{date}
										</p>
										<p className="mt-2 text-lg font-bold text-on-ink">{step}</p>
									</div>
								</Reveal>
							</li>
						))}
					</ol>
				</Section>
			)}

			<Section id="results" title={titles.results}>
				<div className="grid gap-10">
					{edition.results.map((result, i) => (
						<Reveal key={result.track}>
							<article className="group grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-card lg:grid-cols-2">
								<div
									className={cn(
										"relative min-h-72 overflow-hidden",
										i % 2 && "lg:order-last",
									)}
								>
									<img
										src={result.photo}
										alt={`Team ${result.winner}`}
										loading="lazy"
										className="absolute inset-0 size-full object-cover transition-transform duration-1000 motion-safe:group-hover:scale-105"
									/>
									<span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-card/90 px-4 py-2 text-sm font-bold text-card-foreground shadow-lg backdrop-blur">
										<Trophy
											className="size-4 text-brand-orange"
											aria-hidden="true"
										/>
										{result.track}
									</span>
								</div>
								<div className="p-7 md:p-10">
									<p className="text-sm font-bold text-brand-pink">
										{result.placement}
									</p>
									<h3 className="mt-2 text-3xl font-semibold tracking-tight text-card-foreground md:text-4xl">
										{result.winner}
									</h3>
									<p className="mt-4 leading-relaxed text-muted-foreground">
										{result.solution}
									</p>
									<ul
										aria-label="Team members"
										className="mt-6 flex flex-wrap gap-2"
									>
										{result.members.map((member) => (
											<li
												key={member}
												className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm"
											>
												<Users
													className="size-3.5 text-brand-pink"
													aria-hidden="true"
												/>
												{member}
											</li>
										))}
									</ul>
									<dl className="mt-8 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
										<div>
											<dt className="text-sm text-muted-foreground">
												Runner-up
											</dt>
											<dd className="font-semibold text-card-foreground">
												{result.runnerUp}
											</dd>
										</div>
										{result.mentions.length > 0 && (
											<div>
												<dt className="text-sm text-muted-foreground">
													Special mentions
												</dt>
												<dd className="font-semibold text-card-foreground">
													{result.mentions.join(", ")}
												</dd>
											</div>
										)}
									</dl>
								</div>
							</article>
						</Reveal>
					))}
				</div>
			</Section>

			<Section id="partners" title={titles.partners} dark>
				<ul className="flex flex-wrap justify-center gap-5">
					{edition.partners.map((partner, i) => (
						<li key={partner.name} className="w-full sm:w-64">
							<Reveal delay={(i % 4) * 80} className="h-full">
								<div className="card-glass flex h-full flex-col items-center p-6 text-center transition-transform duration-300 hover:-translate-y-1">
									{partner.logo && (
										<div className="mb-4 flex h-24 w-full items-center justify-center rounded-xl bg-white/10 p-4">
											<img
												src={partner.logo}
												alt=""
												loading="lazy"
												className="max-h-full max-w-full object-contain"
											/>
										</div>
									)}
									<p className="font-bold text-on-ink">{partner.name}</p>
									<p className="mt-1 text-sm text-on-ink-muted">
										{partner.role}
									</p>
								</div>
							</Reveal>
						</li>
					))}
				</ul>
			</Section>

			<Section id="recordings" title={titles.recordings}>
				<ul className="flex flex-wrap justify-center gap-6">
					{edition.recordings.map(([label, id], i) => (
						<li key={id} className="w-full sm:w-80">
							<Reveal delay={(i % 3) * 80} className="h-full">
								<a
									href={`https://www.youtube.com/playlist?list=${id}`}
									target="_blank"
									rel="noreferrer noopener"
									className={cn(
										"group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-transform duration-500 hover:-translate-y-1",
										FOCUS,
									)}
								>
									<span className="surface-ink relative flex aspect-video items-center justify-center overflow-hidden">
										<span
											className="absolute inset-0 bg-gradient-to-br from-brand/50 via-brand-pink/30 to-brand-orange/40 transition-transform duration-700 group-hover:scale-125"
											aria-hidden="true"
										/>
										<span className="relative flex size-16 items-center justify-center rounded-full bg-white/90 text-brand-pink shadow-xl transition-transform duration-300 group-hover:scale-110">
											<Play
												className="size-6 fill-current"
												aria-hidden="true"
											/>
										</span>
									</span>
									<span className="flex items-center justify-between gap-3 p-5 font-semibold text-card-foreground">
										{label}
										<ArrowUpRight
											className="size-5 shrink-0 text-muted-foreground group-hover:text-brand-pink"
											aria-hidden="true"
										/>
									</span>
								</a>
							</Reveal>
						</li>
					))}
				</ul>
			</Section>
		</div>
	);
};
