import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/button";
import { resolveHref } from "@/lib/href";
import { useAbout } from "@/configs/about-config";
import { cn } from "@/lib/utils";

export const About = () => {
	const about = useAbout();
	if (!about) return null;

	return (
		<section id="about" className="section-pad">
			<div className="shell">
				<div
					className={cn(
						"lg:grid lg:grid-cols-2 lg:gap-10 lg:items-center",
						about.video ? "" : "lg:grid-cols-1",
					)}
				>
					{/* Text column */}
					<div className="mb-8 lg:mb-0 lg:pr-10">
						<SectionHeading
							eyebrow={about.eyebrow}
							title={about.title}
							subtitle={about.subtitle}
							align="left"
						/>
						<p className="mt-6 text-base leading-relaxed text-muted-foreground">
							{about.body}
						</p>
						{about.buttons.length > 0 && (
							<div className="mt-8 flex flex-col sm:flex-row gap-4">
								{about.buttons.map((button, index) => (
									<a
										key={index}
										href={resolveHref(button.href)}
										className="w-full sm:w-auto"
									>
										<Button
											variant={index === 0 ? "default" : "outline"}
											size="lg"
											className="w-full"
										>
											{button.label}
										</Button>
									</a>
								))}
							</div>
						)}
					</div>

					{/* Video / logo animation column */}
					{about.video && (
						<div className="relative">
							<div className="aspect-video rounded-3xl border border-border bg-muted overflow-hidden shadow-card">
								<video
									src={about.video}
									controls
									loop
									muted
									playsInline
									className="w-full h-full object-cover"
									poster={about.video}
								/>
							</div>
						</div>
					)}
				</div>
			</div>
		</section>
	);
};
