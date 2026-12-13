import { editions } from "@/configs/editions-config";

export const PastEditions = () => (
	<section id="editions" className="section-pad">
		<div className="shell px-5 md:px-8">
			<h2 className="text-4xl font-extrabold md:text-5xl">
				<span className="gradient-text">Past Editions</span>
			</h2>

			{editions.map((edition) => (
				<article key={edition.year} className="mt-10">
					<h3 className="font-display text-2xl font-extrabold">
						{edition.title}
					</h3>
					<p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
						{edition.summary}
					</p>

					<dl className="mt-8 grid grid-cols-2 gap-6 border-y border-border py-6 md:grid-cols-4">
						{edition.stats.map((stat) => (
							<div key={stat.label} className="flex flex-col-reverse">
								<dt className="text-sm text-muted-foreground">{stat.label}</dt>
								<dd className="font-display text-3xl font-extrabold text-primary">
									{stat.value}
								</dd>
							</div>
						))}
					</dl>

					<h4 id="winners" className="mt-10 font-display text-xl font-bold">
						Winners by track
					</h4>
					<ul className="mt-4 divide-y divide-border">
						{edition.results.map((result) => (
							<li
								key={result.track}
								className="grid gap-2 py-5 md:grid-cols-[1fr_1fr_1fr_1.5fr] md:gap-6"
							>
								<p className="font-bold">{result.track}</p>
								<p>
									<span className="block text-sm text-muted-foreground">
										Winner
									</span>
									<span className="font-display text-lg font-extrabold text-primary">
										{result.winner}
									</span>
								</p>
								<p>
									<span className="block text-sm text-muted-foreground">
										Runner-up
									</span>
									{result.runnerUp}
								</p>
								<p>
									<span className="block text-sm text-muted-foreground">
										Special mentions
									</span>
									{result.mentions.join(", ")}
								</p>
							</li>
						))}
					</ul>
				</article>
			))}
		</div>
	</section>
);
