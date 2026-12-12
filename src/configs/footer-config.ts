import { useEffect, useState } from "react";
import { fetchSheetRows, findColumn } from "@/lib/sheet";

const SHEET_ID = "1yo7ImeRT_2Fhz6m3wcKtEv2k7KV7wkjcsBLdVgZvcd4";
const TAB_NAME = "footer";
const SAVED_KEY = "footer-v1";

export interface FooterInfo {
	eyebrow: string;
	title: string;
	logoUrl: string;
	description: string;
	organisation: string;
	supportEmail: string;
	organisationUrl: string;
	credit: string;
	creditNote: string;
}

/** Converts vertical sheet rows (field | value) into footer information. */
export const buildFooterInfo = (rows: string[][]): FooterInfo | null => {
	const [header, ...body] = rows;
	if (!header) return null;

	const iField = findColumn(header, "field");
	const iValue = findColumn(header, "value");

	if (iField < 0 || iValue < 0) return null;

	const values: Record<string, string> = {};

	for (const row of body) {
		const field = (row[iField] ?? "").trim().toLowerCase();
		const value = (row[iValue] ?? "").trim();

		if (!field || !value) continue;

		values[field] = value;
	}

	return {
		eyebrow: values.eyebrow ?? "",
		title: values.title ?? "",
		logoUrl: values.logo_url ?? "",
		description: values.description ?? "",
		organisation: values.organisation ?? "",
		supportEmail: values.support_email ?? "",
		organisationUrl: values.organisation_url ?? "",
		credit: values.credit ?? "",
		creditNote: values.credit_note ?? "",
	};
};

const readSaved = (): FooterInfo | null => {
	try {
		const raw = localStorage.getItem(SAVED_KEY);
		return raw ? (JSON.parse(raw) as FooterInfo) : null;
	} catch {
		return null;
	}
};

/**
 * Returns footer information.
 * Shows the last saved copy first, then fetches the sheet on every load.
 * If fetching fails, the saved copy stays.
 */
export const useFooterInfo = (): FooterInfo | null => {
	const [info, setInfo] = useState<FooterInfo | null>(readSaved);

	useEffect(() => {
		const controller = new AbortController();

		fetchSheetRows(SHEET_ID, TAB_NAME, controller.signal)
			.then((rows) => {
				const data = buildFooterInfo(rows);
				if (!data) return;

				setInfo(data);

				try {
					localStorage.setItem(SAVED_KEY, JSON.stringify(data));
				} catch {
					/* storage unavailable, ignore */
				}
			})
			.catch(() => {
				/* keep the saved copy */
			});

		return () => controller.abort();
	}, []);

	return info;
};
