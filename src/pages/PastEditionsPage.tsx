import type { ReactNode } from "react";
import { useEdition } from "@/configs/editions-config";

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

export const PastEditionsPage = () => {
	const edition = useEdition();
	if (!edition) return null;

	return (
		<>
			<header className="surface-ink section-pad">
				<div className="shell px-5 md:px-8">
					<h1 className="text-4xl font-extrabold md:text-6xl">
						<span className="gradient-text">{edition.title}</span>
					</h1>
					<p className="mt-4 mb-8 max-w-2xl text-lg text-on-ink-muted">
						{edition.summary}
					</p>
					<div className="grid min-h-64 place-items-center rounded-2xl border border-brand-pink/30 bg-on-ink/5 p-8">
						<img
							src={edition.photo}
							alt={`${edition.title} event`}
							className="size-48 rounded-2xl object-contain"
						/>
					</div>
				</div>
			</header>

			<Section title={edition.sectionTitles.stats}>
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

			<Section title={edition.sectionTitles.journey} dark>
				<ol className="grid gap-5 border-l-2 border-brand-pink pl-6">
					{edition.journey.map(([date, step]) => (
						<li key={step}>
							<p className="text-sm text-brand-orange">{date}</p>
							<p className="font-display font-bold">{step}</p>
						</li>
					))}
				</ol>
			</Section>

			<Section title={edition.sectionTitles.results}>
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
								<p className="font-semibold">{result.placement}</p>
								<p>{result.solution}</p>
								<div className="mt-2">
									<h4 className="text-sm font-bold uppercase tracking-wide text-muted-foreground">
										Members
									</h4>
									<ul className="mt-2 list-inside list-disc text-sm leading-6">
										{result.members.map((member) => (
											<li key={member}>{member}</li>
										))}
									</ul>
								</div>
								<p>Runner-up: {result.runnerUp}</p>
								<p>Special mentions: {result.mentions.join(", ")}</p>
							</div>
						</article>
					))}
				</div>
			</Section>

			<Section title={edition.sectionTitles.partners} dark>
				<ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
					{edition.partners.map((partner) => (
						<li
							key={partner.name}
							className="card-glass grid content-start gap-4 p-5"
						>
							{partner.logo && (
								<div className="flex h-28 items-center justify-center overflow-hidden rounded-xl bg-white px-5 py-3">
									<img
										src={partner.logo}
										alt={`${partner.name} logo`}
										loading="lazy"
										className="max-h-full max-w-full object-contain"
									/>
								</div>
							)}
							<p className="font-display font-bold">{partner.name}</p>
							<p className="text-sm text-on-ink-muted">{partner.role}</p>
						</li>
					))}
				</ul>
			</Section>

			<Section title={edition.sectionTitles.recordings}>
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
			</Section>
		</>
	);
};
