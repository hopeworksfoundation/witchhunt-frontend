import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	title: string;
	description?: string | undefined;
	children: ReactNode;
	contentClassName?: string;
}

/** Accessible modal shell (focus trap, Esc, labelled title) via Radix. */
export function Modal({
	open,
	onOpenChange,
	title,
	description,
	children,
	contentClassName,
}: ModalProps) {
	return (
		<Dialog.Root open={open} onOpenChange={onOpenChange}>
			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in" />
				<Dialog.Content
					className={cn(
						"fixed left-1/2 top-1/2 z-50 max-h-[88dvh] w-[min(32rem,92vw)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-lg sm:p-8",
						"data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 duration-200",
						contentClassName,
					)}
				>
					<div className="mb-5 flex items-start justify-between gap-4">
						<div>
							<Dialog.Title className="text-xl font-extrabold text-card-foreground">
								{title}
							</Dialog.Title>
							{description ? (
								<Dialog.Description className="mt-1 text-sm text-muted-foreground">
									{description}
								</Dialog.Description>
							) : null}
						</div>
						<Dialog.Close
							className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-secondary"
							aria-label="Close dialog"
						>
							<X className="size-4" aria-hidden="true" />
						</Dialog.Close>
					</div>
					{children}
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
