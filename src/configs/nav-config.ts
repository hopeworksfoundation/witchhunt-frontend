import { useEffect, useState } from "react";
import { fetchSheetRows, findColumn } from "@/lib/sheet";

const SHEET_ID = "1yo7ImeRT_2Fhz6m3wcKtEv2k7KV7wkjcsBLdVgZvcd4";
const TAB_NAME = "navbar";
const SAVED_KEY = "navbar-v1";

export type NavLink = { label: string; href: string };

export type NavEntry =
	| { type: "link"; label: string; href: string }
	| { type: "dropdown"; label: string; links: NavLink[] };

/** Shown until the sheet loads, or if it cannot be used. */
export const DEFAULT_NAV: NavEntry[] = [
	{ type: "link", label: "About", href: "#about" },
	{
		type: "dropdown",
		label: "Hackathon",
		links: [
			{ label: "Tracks & Themes", href: "#tracks" },
			{ label: "Event Roadmap", href: "#roadmap" },
			{ label: "Awards & Recognition", href: "#awards" },
			{ label: "Winners", href: "#winners" },
			{ label: "FAQs", href: "#faqs" },
			{ label: "Bootcamp Recordings", href: "#recordings" },
		],
	},
	{
		type: "dropdown",
		label: "Community",
		links: [
			{ label: "Team", href: "#team" },
			{ label: "Mentors", href: "#mentors" },
			{ label: "Volunteers", href: "#volunteers" },
			{ label: "Contribute", href: "#contribute" },
			{ label: "Partners & Collaborators", href: "#partners" },
		],
	},
	{ type: "link", label: "Past Editions", href: "#editions" },
];

/** Allows in-page anchors, same-site paths and https links only. */
const isSafeHref = (href: string): boolean =>
	/^(#|\/(?![/\\])|https:\/\/)/i.test(href);

type NavRow = {
	label: string;
	href: string;
	parent: string;
	enabled: boolean;
	order: number;
};

/** Builds ordered navbar entries from the `navbar` sheet tab. */
export const buildNav = (rows: string[][]): NavEntry[] | null => {
	const [header, ...body] = rows;
	if (!header) return null;

	const iLabel = findColumn(header, "label");
	const iHref = findColumn(header, "href");
	const iParent = findColumn(header, "parent");
	const iEnabled = findColumn(header, "enabled");
	const iOrder = findColumn(header, "order");

	if (iLabel < 0 || iHref < 0 || iEnabled < 0) return null;

	const visibleRows: NavRow[] = body
		.map((row, index) => {
			const orderValue = Number.parseFloat(row[iOrder] ?? "");
			return {
				label: (row[iLabel] ?? "").trim(),
				href: (row[iHref] ?? "").trim(),
				parent: iParent < 0 ? "" : (row[iParent] ?? "").trim(),
				enabled: ["1", "true"].includes(
					(row[iEnabled] ?? "").trim().toLowerCase(),
				),
				order: Number.isFinite(orderValue) ? orderValue : index + 1,
			};
		})
		.filter((row) => row.enabled && row.label && isSafeHref(row.href))
		.sort((a, b) => a.order - b.order);

	const entries: NavEntry[] = [];

	for (const row of visibleRows) {
		if (!row.parent) {
			entries.push({ type: "link", label: row.label, href: row.href });
			continue;
		}

		let group = entries.find(
			(entry): entry is Extract<NavEntry, { type: "dropdown" }> =>
				entry.type === "dropdown" &&
				entry.label.toLowerCase() === row.parent.toLowerCase(),
		);
		if (!group) {
			group = { type: "dropdown", label: row.parent, links: [] };
			entries.push(group);
		}
		group.links.push({ label: row.label, href: row.href });
	}

	return entries;
};

const readSaved = (): NavEntry[] => {
	try {
		const raw = localStorage.getItem(SAVED_KEY);
		const saved: unknown = raw ? JSON.parse(raw) : null;
		return Array.isArray(saved) && saved.length
			? (saved as NavEntry[])
			: DEFAULT_NAV;
	} catch {
		return DEFAULT_NAV;
	}
};

/**
 * Shows the last saved menu immediately, then refreshes it from the sheet.
 * A failed request leaves the saved menu in place; with no saved menu, the default menu stays.
 */
export const useNavConfig = (): NavEntry[] => {
	const [nav, setNav] = useState<NavEntry[]>(readSaved);

	useEffect(() => {
		const controller = new AbortController();

		fetchSheetRows(SHEET_ID, TAB_NAME, controller.signal)
			.then((rows) => {
				const data = buildNav(rows);
				if (!data?.length) {
					throw new Error("Navigation sheet has no usable rows.");
				}

				setNav(data);
				try {
					localStorage.setItem(SAVED_KEY, JSON.stringify(data));
				} catch {
					/* storage unavailable */
				}
			})
			.catch((error: unknown) => {
				if (error instanceof Error && error.name === "AbortError") return;
				console.error("Failed to load navigation from Google Sheets.", error);
			});

		return () => controller.abort();
	}, []);

	return nav;
};
