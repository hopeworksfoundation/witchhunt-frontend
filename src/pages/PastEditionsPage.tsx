import type { ReactNode } from "react";
import { edition } from "@/configs/editions-config";

/** Visible while developing, hidden in the production build. */
const Placeholder = ({ children }: { children: ReactNode }) =>
	import.meta.env.DEV ? (
		<div className="grid min-h-32 place-items-center rounded-2xl border-2 border-dashed border-brand-pink/50 p-4 text-center text-sm">
			{children}
		</div>
	) : null;

const Section = ({
	title,
	children,
	dark = false,
}: {
	title: string;
	children: ReactNode;
	dark?: boolean;
}) => (
	<section className={dark ? "surface-ink section-pad" : "section-pad"}>
		<div className="shell px-5 md:px-8">
			<h2 className="mb-8 text-3xl font-extrabold md:text-4xl">{title}</h2>
			{children}
		</div>
	</section>
);

export const PastEditionsPage = () => (
	<>
		<header className="surface-ink section-pad">
			<div className="shell px-5 md:px-8">
				<h1 className="text-4xl font-extrabold md:text-6xl">
					<span className="gradient-text">{edition.title}</span>
				</h1>
				<p className="mt-4 mb-8 max-w-2xl text-lg text-on-ink-muted">
					{edition.summary}
				</p>
				<Placeholder>Hero photo or video</Placeholder>
			</div>
		</header>

		<Section title="In numbers">
			<dl className="grid grid-cols-2 gap-6 md:grid-cols-5">
				{edition.stats.map(([value, label]) => (
					<div key={label} className="flex flex-col-reverse">
						<dt className="text-sm text-muted-foreground">{label}</dt>
						<dd className="font-display text-3xl font-extrabold text-primary">
							{value}
						</dd>
					</div>
				))}
			</dl>
		</Section>

		<Section title="The journey" dark>
			<ol className="grid gap-5 border-l-2 border-brand-pink pl-6">
				{edition.journey.map(([date, step]) => (
					<li key={step}>
						<p className="text-sm text-brand-orange">{date}</p>
						<p className="font-display font-bold">{step}</p>
					</li>
				))}
			</ol>
		</Section>

		<Section title="Winners by track">
			<div className="grid gap-8 md:grid-cols-2">
				{edition.results.map((result) => (
					<article
						key={result.track}
						className="overflow-hidden rounded-3xl border border-border"
					>
						<img
							src={result.photo}
							alt={`Team ${result.winner}`}
							loading="lazy"
							className="aspect-video w-full bg-muted object-contain"
						/>
						<div className="grid gap-2 p-6">
							<p className="text-sm text-muted-foreground">{result.track}</p>
							<h3 className="text-2xl font-extrabold text-primary">
								{result.winner}
							</h3>
							<Placeholder>Project name and one-line description</Placeholder>
							<p>Runner-up: {result.runnerUp}</p>
							<p>Special mentions: {result.mentions.join(", ")}</p>
						</div>
					</article>
				))}
			</div>
		</Section>

		<Section title="Partners" dark>
			<ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
				{edition.partners.map(([name, role]) => (
					<li key={name} className="card-glass p-5">
						<p className="font-display font-bold">{name}</p>
						<p className="text-sm text-on-ink-muted">{role}</p>
					</li>
				))}
			</ul>
		</Section>

		<Section title="Bootcamp recordings">
			<ul className="grid gap-3">
				{edition.recordings.map(([label, id]) => (
					<li key={id}>
						<a
							href={`https://www.youtube.com/playlist?list=${id}`}
							target="_blank"
							rel="noreferrer noopener"
							className="font-bold text-primary underline underline-offset-4"
						>
							{label}
						</a>
					</li>
				))}
			</ul>
			{import.meta.env.DEV && (
				<div className="mt-10">
					<Placeholder>6–8 event photos and 1–2 participant quotes</Placeholder>
				</div>
			)}
		</Section>
	</>
);
