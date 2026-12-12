import { Icon } from "@/components/ui/Icon";
import { useFooterInfo } from "@/lib/footer-config";
import { useFooterSocials } from "@/lib/footer-socials-config";

const navItems = [
	{ id: "tracks", label: "Tracks & Themes", href: "#tracks" },
	{ id: "roadmap", label: "Event Roadmap", href: "#roadmap" },
	{ id: "awards", label: "Awards & Recognition", href: "#awards" },
	{ id: "winners", label: "Winners", href: "#winners" },
	{ id: "faqs", label: "FAQs", href: "#faqs" },
	{ id: "recordings", label: "Bootcamp Recordings", href: "#recordings" },
];

export const getDriveImageUrl = (url: string): string => {
	const match =
		url.match(/\/file\/d\/([^/]+)/) ||
		url.match(/\/d\/([^/]+)/) ||
		url.match(/[?&]id=([^&]+)/);

	return match
		? `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`
		: url;
};

export const Footer = () => {
	const info = useFooterInfo();
	const socials = useFooterSocials();
	if (!info) return null;
	return (
		<footer className="surface-ink border-t border-brand-pink/30">
			<div className="shell px-5 py-14 md:px-8 md:py-16">
				<div className="grid gap-12 border-b border-on-ink/15 pb-12 md:grid-cols-[minmax(0,1.4fr)_0.7fr_0.9fr] md:gap-10">
					<div>
						<div className="flex items-start gap-5">
							<div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-xl border border-brand-pink/30 bg-on-ink/5 shadow-[0_0_20px_rgba(236,72,153,0.12)]">
								<img
									src={getDriveImageUrl(info.logoUrl)}
									alt="WitchHunt logo"
									className="h-full w-full object-contain"
								/>
							</div>

							<div className="min-w-0 pt-1">
								<p className="eyebrow text-brand-orange">{info.eyebrow}</p>
								<p className="mt-2 font-display text-2xl font-extrabold md:text-3xl">
									{info.title}
								</p>
							</div>
						</div>
						<p className="mt-6 max-w-md text-sm leading-7 text-on-ink-muted">
							{info.description}
						</p>
						<div className="mt-7 flex flex-wrap gap-3">
							{socials.map((social) => (
								<a
									key={social.id}
									href={social.url}
									target="_blank"
									rel="noreferrer noopener"
									aria-label={social.label}
									className="grid size-11 place-items-center rounded-full border border-on-ink/20 bg-on-ink/5 text-on-ink transition-colors hover:bg-on-ink/15"
								>
									<Icon name={social.icon} className="size-4" />
								</a>
							))}
						</div>
					</div>

					<nav aria-label="Footer navigation">
						<h3 className="eyebrow mb-5 text-brand-pink">Explore</h3>
						<ul className="grid gap-3 text-sm text-on-ink-muted">
							{navItems.map((item) => (
								<li key={item.id}>
									<a
										href={item.href}
										className="transition-colors hover:text-on-ink"
									>
										{item.label}
									</a>
								</li>
							))}
						</ul>
					</nav>

					<div>
						<h3 className="eyebrow mb-5 text-brand-pink">Get in touch</h3>
						<ul className="grid gap-4 text-sm text-on-ink-muted">
							<li>
								<span className="mb-1 block text-xs font-semibold uppercase tracking-[0.12em] text-on-ink/60">
									Email
								</span>
								<a
									href={`mailto:${info.supportEmail}`}
									className="break-words transition-colors hover:text-on-ink"
								>
									{info.supportEmail}
								</a>
							</li>
							<li>
								<span className="mb-1 block text-xs font-semibold uppercase tracking-[0.12em] text-on-ink/60">
									Organised by
								</span>
								<a
									href={info.organisationUrl}
									target="_blank"
									rel="noreferrer noopener"
									className="transition-colors hover:text-on-ink"
								>
									{info.organisation}
								</a>
							</li>
						</ul>
					</div>
				</div>

				<div className="flex flex-col gap-5 pt-6 text-sm text-on-ink-muted md:flex-row md:items-start md:justify-between">
					<p>
						© {new Date().getFullYear()} {info.organisation}. All rights
						reserved.
					</p>
					<div className="max-w-xl md:text-right">
						<p className="font-semibold text-on-ink">{info.credit}</p>
						<p className="mt-1 text-xs leading-relaxed">{info.creditNote}</p>
					</div>
				</div>
			</div>
		</footer>
	);
};
