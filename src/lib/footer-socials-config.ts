import { useEffect, useState } from "react";
import { fetchSheetRows, findColumn } from "@/lib/sheet";

const SHEET_ID = "1yo7ImeRT_2Fhz6m3wcKtEv2k7KV7wkjcsBLdVgZvcd4";
const TAB_NAME = "footer_socials";
const SAVED_KEY = "footer-socials-v1";

export type FooterSocial = {
	id: string;
	label: string;
	url: string;
	icon: string;
};

export const buildFooterSocials = (rows: string[][]): FooterSocial[] => {
	const [header, ...body] = rows;
	if (!header) return [];

	const iId = findColumn(header, "id");
	const iLabel = findColumn(header, "label");
	const iUrl = findColumn(header, "url");
	const iIcon = findColumn(header, "icon");

	if (iId < 0 || iLabel < 0 || iUrl < 0 || iIcon < 0) return [];

	return body
		.map((row) => ({
			id: (row[iId] ?? "").trim(),
			label: (row[iLabel] ?? "").trim(),
			url: (row[iUrl] ?? "").trim(),
			icon: (row[iIcon] ?? "").trim(),
		}))
		.filter((social) => social.id && social.label && social.url && social.icon);
};

const readSaved = (): FooterSocial[] => {
	try {
		const raw = localStorage.getItem(SAVED_KEY);
		return raw ? (JSON.parse(raw) as FooterSocial[]) : [];
	} catch {
		return [];
	}
};

export const useFooterSocials = (): FooterSocial[] => {
	const [socials, setSocials] = useState<FooterSocial[]>(readSaved);

	useEffect(() => {
		const controller = new AbortController();

		fetchSheetRows(SHEET_ID, TAB_NAME, controller.signal)
			.then((rows) => {
				const data = buildFooterSocials(rows);
				setSocials(data);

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

	return socials;
};
