import { Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type FaqItem = { question: string; answer: string[] };
type FaqGroup = { title: string; items: FaqItem[] };

// Hardcoded for now. Will come from the sheet in a later ticket.
const FAQ_GROUPS: FaqGroup[] = [
	{
		title: "General participation & team structure",
		items: [
			{
				question: "Who can participate as a teammate or mentor?",
				answer: [
					"The hackathon is open to both technical and non-technical participants, including working and non-working women.",
					"Retired parents aged 60+ are encouraged to join as teammates. Experience is a huge asset and there is no upper age limit.",
					"Mentors should be experienced developers, designers, product managers, or industry professionals willing to guide participants.",
					"Mentoring is a voluntary and unpaid role: a way to give back to the community and network with other professionals.",
				],
			},
			{
				question: "What are the team requirements?",
				answer: ["Answer coming soon."],
			},
			{
				question: "Are external or inter-college members allowed?",
				answer: ["Answer coming soon."],
			},
		],
	},
	{
		title: "Mentorship program access",
		items: [
			{
				question: "How does the mentoring process work?",
				answer: ["Answer coming soon."],
			},
			{
				question: 'What is the role of a "Mentee"?',
				answer: ["Answer coming soon."],
			},
		],
	},
];

const FaqRow = ({
	item,
	open,
	onToggle,
}: {
	item: FaqItem;
	open: boolean;
	onToggle: () => void;
}) => {
	return (
		<div
			className={cn(
				"card-glass transition-colors duration-300",
				open && "border-brand-pink/50 bg-white/10",
			)}
		>
			<button
				type="button"
				aria-expanded={open}
				onClick={onToggle}
				className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6"
			>
				<span className="font-display text-base font-bold md:text-lg">
					{item.question}
				</span>
				<span
					className={cn(
						"grid size-8 shrink-0 place-items-center rounded-full bg-linear-to-br from-brand to-brand-pink text-primary-foreground transition-transform duration-300",
						open && "rotate-45",
					)}
				>
					<Plus className="size-4" />
				</span>
			</button>

			<div
				className={cn(
					"grid transition-all duration-300 ease-out",
					open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
				)}
			>
				<div className="overflow-hidden">
					<ul className="grid gap-3 px-5 pb-5 text-sm leading-relaxed text-on-ink-muted md:px-6 md:text-base">
						{item.answer.map((line) => (
							<li key={line} className="flex gap-3">
								<span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-orange" />
								{line}
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
};

export const Faqs = () => {
	const [openQuestion, setOpenQuestion] = useState<string | null>(
		FAQ_GROUPS[0].items[0].question,
	);

	return (
		<section id="faqs" className="surface-ink section-pad">
			<div className="shell max-w-3xl">
				<div className="mb-12 text-center">
					<span className="eyebrow text-brand-orange">Got questions?</span>
					<h2 className="mt-3 text-4xl font-extrabold md:text-5xl">
						<span className="gradient-text">FAQs</span>
					</h2>
				</div>

				<div className="grid gap-12">
					{FAQ_GROUPS.map((group) => (
						<div key={group.title}>
							<h3 className="mb-5 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-pink">
								{group.title}
							</h3>
							<div className="grid gap-3">
								{group.items.map((item) => (
									<FaqRow
										key={item.question}
										item={item}
										open={openQuestion === item.question}
										onToggle={() =>
											setOpenQuestion(
												openQuestion === item.question ? null : item.question,
											)
										}
									/>
								))}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
