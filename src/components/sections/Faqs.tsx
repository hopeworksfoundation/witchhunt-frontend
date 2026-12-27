import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { type FaqGroup, type FaqItem, useFaqs } from "@/configs/faqs-config";
import { cn } from "@/lib/utils";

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
				open && "border-brand-pink/50 bg-on-ink/10",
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
	const groups = useFaqs();
	// undefined = user hasn't clicked yet, so the first question stays open by default
	const [picked, setPicked] = useState<string | null | undefined>(undefined);

	// The section renders after the sheet loads, so scroll to it then.
	useEffect(() => {
		if (groups.length && window.location.hash === "#faqs") {
			document.getElementById("faqs")?.scrollIntoView();
		}
	}, [groups.length]);

	if (groups.length === 0) return null;

	const idOf = (group: FaqGroup, item: FaqItem) =>
		`${group.title}::${item.question}`;
	const openId =
		picked === undefined ? idOf(groups[0], groups[0].items[0]) : picked;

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
					{groups.map((group) => (
						<div key={group.title}>
							<h3 className="mb-5 inline-flex rounded-full border border-on-ink/15 bg-on-ink/5 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-pink">
								{group.title}
							</h3>
							<div className="grid gap-3">
								{group.items.map((item) => {
									const id = idOf(group, item);
									return (
										<FaqRow
											key={id}
											item={item}
											open={openId === id}
											onToggle={() => setPicked(openId === id ? null : id)}
										/>
									);
								})}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
