import { findColumn } from "@/lib/sheet";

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
