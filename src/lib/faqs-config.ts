import { useEffect, useState } from "react";
import { fetchSheetRows, findColumn } from "@/lib/sheet";

const SHEET_ID = "1yo7ImeRT_2Fhz6m3wcKtEv2k7KV7wkjcsBLdVgZvcd4";
const TAB_NAME = "faqs";
const SAVED_KEY = "faqs-v1";

/**
 * FAQ rules. Sheet tab `faqs`, first row = headers:
 *
 *   section | question | answer
 *
 * - rows with the same section are grouped, in sheet order
 * - each line in the answer cell becomes one bullet
 * - rows with an empty section, question or answer are skipped
 */

export type FaqItem = { question: string; answer: string[] };
export type FaqGroup = { title: string; items: FaqItem[] };

/** Turns sheet rows (first row = header) into FAQ groups. */
export const buildFaqGroups = (rows: string[][]): FaqGroup[] => {
	const [header, ...body] = rows;
	if (!header) return [];

	const iSection = findColumn(header, "section");
	const iQuestion = findColumn(header, "question");
	const iAnswer = findColumn(header, "answer");
	if (iSection < 0 || iQuestion < 0 || iAnswer < 0) return [];

	const groups: FaqGroup[] = [];

	for (const row of body) {
		const title = (row[iSection] ?? "").trim();
		const question = (row[iQuestion] ?? "").trim();
		const answer = (row[iAnswer] ?? "")
			.split(/\r?\n/)
			.map((line) => line.trim())
			.filter(Boolean);

		if (!title || !question || answer.length === 0) continue;

		let group = groups.find((g) => g.title === title);
		if (!group) {
			group = { title, items: [] };
			groups.push(group);
		}
		group.items.push({ question, answer });
	}

	return groups;
};

const readSaved = (): FaqGroup[] => {
	try {
		const raw = localStorage.getItem(SAVED_KEY);
		return raw ? (JSON.parse(raw) as FaqGroup[]) : [];
	} catch {
		return [];
	}
};

/**
 * Returns the FAQ groups.
 * Shows the last saved copy first, then fetches the sheet on every load.
 * If the fetch fails, the saved copy stays. If nothing is saved, the list is empty.
 */
export const useFaqs = (): FaqGroup[] => {
	const [groups, setGroups] = useState<FaqGroup[]>(readSaved);

	useEffect(() => {
		const controller = new AbortController();

		fetchSheetRows(SHEET_ID, TAB_NAME, controller.signal)
			.then((rows) => {
				const data = buildFaqGroups(rows);
				setGroups(data);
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

	return groups;
};
