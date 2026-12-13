import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { useFooterInfo } from "@/configs/footer-config";
import { useFooterSocials } from "@/configs/footer-socials-config";
import { getDriveImageUrl } from "@/lib/drive-image";
import { resolveHref } from "@/lib/href";

const navItems = [
	{ id: "tracks", label: "Tracks & Themes", href: "#tracks" },
	{ id: "roadmap", label: "Event Roadmap", href: "#roadmap" },
	{ id: "awards", label: "Awards & Recognition", href: "#awards" },
	{ id: "winners", label: "Winners", href: "#winners" },
	{ id: "faqs", label: "FAQs", href: "#faqs" },
	{ id: "recordings", label: "Bootcamp Recordings", href: "#recordings" },
];

const terms = [
	"Teams must consist of a minimum of 3 and a maximum of 5 participants, of which at least one member must be a HopeWorks student.",
	"Each team must ensure that at least 50% of its members are women.",
	"The contest will be conducted in two phases. Phase 1 will be conducted virtually.",
	"Phase 2 will be limited to the finalists shortlisted from Phase 1. The final round of Phase 2 will be conducted in person in Bengaluru in May 2026.",
	"All registration and participant data will be handled in compliance with applicable government regulations and data confidentiality standards.",
];

export const Footer = () => {
	const info = useFooterInfo();
	const socials = useFooterSocials();
	const [termsOpen, setTermsOpen] = useState(false);
	if (!info) return null;
	return (
		<>
			<footer className="surface-ink border-t border-brand-pink/30">
				<div className="shell px-5 py-14 md:px-8 md:py-16">
					<div className="grid gap-12 border-b border-on-ink/15 pb-12 md:grid-cols-[minmax(0,1.4fr)_0.7fr_0.9fr] md:gap-10">
						<div>
							<div className="flex items-start gap-5">
								<div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-xl border border-brand-pink/30 bg-on-ink/5 shadow-[0_0_20px_color-mix(in_oklch,var(--color-brand-pink)_20%,transparent)]">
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
											href={resolveHref(item.href)}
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
										className="wrap-break-word transition-colors hover:text-on-ink"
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
						<div className="grid justify-items-start gap-2">
							<p>
								© {new Date().getFullYear()} {info.organisation}. All rights
								reserved.
							</p>
							<Button
								type="button"
								variant="link"
								aria-haspopup="dialog"
								onClick={() => setTermsOpen(true)}
								className="h-auto rounded-none p-0 text-on-ink-muted hover:bg-transparent hover:text-on-ink"
							>
								Terms &amp; Conditions
							</Button>
						</div>

						<div className="max-w-xl md:text-right">
							<p className="font-semibold text-on-ink">{info.credit}</p>
							<p className="mt-1 text-xs leading-relaxed">{info.creditNote}</p>
						</div>
					</div>
				</div>
			</footer>
			<Modal
				open={termsOpen}
				onOpenChange={setTermsOpen}
				title="Terms & Conditions"
				description="WitchHunt · Women in Technology Challenge"
				contentClassName="w-[min(42rem,92vw)]"
			>
				<ol className="divide-y divide-border px-6 sm:px-8">
					{terms.map((condition, index) => (
						<li key={condition} className="flex gap-4 py-4">
							<span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
								{index + 1}
							</span>
							<p className="pt-1 text-sm leading-6 text-card-foreground">
								{condition}
							</p>
						</li>
					))}
				</ol>
			</Modal>
		</>
	);
};
