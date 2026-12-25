import { useEffect, useState } from "react";
import { fetchSheetRows, findColumn } from "@/lib/sheet";

const SHEET_ID = "1yo7ImeRT_2Fhz6m3wcKtEv2k7KV7wkjcsBLdVgZvcd4";
const TAB_NAME = "past_edition";
const SAVED_KEY = "past-editions-v1";

/**
 * The `past_edition` tab uses these columns:
 *
 *   type | order | title | value | description | photo | placement | members | runner_up | mentions
 *
 * `photo` contains the hero image for meta rows and the image for result and partner rows.
 * `section` rows set a section heading (title is stats, journey, results, partners, or recordings;
 * value is the heading). Other rows use type `stat`, `journey`, `result`, `partner`, or
 * `recording`. Put multiple members and mentions on separate lines.
 */
export type EditionResult = {
	track: string;
	winner: string;
	placement: string;
	solution: string;
	members: string[];
	photo: string;
	runnerUp: string;
	mentions: string[];
};

export type Edition = {
	title: string;
	summary: string;
	photo: string;
	sectionTitles: {
		stats: string;
		journey: string;
		results: string;
		partners: string;
		recordings: string;
	};
	stats: Array<[string, string]>;
	journey: Array<[string, string]>;
	partners: Array<{ name: string; role: string; logo: string }>;
	recordings: Array<[string, string]>;
	results: EditionResult[];
};

type SheetRow = {
	type: string;
	order: number;
	title: string;
	value: string;
	description: string;
	photo: string;
	placement: string;
	members: string[];
	runnerUp: string;
	mentions: string[];
};

const splitList = (value: string): string[] =>
	value
		.split(/\r?\n/)
		.map((item) => item.trim())
		.filter(Boolean);

/** Converts the `past_edition` tab into the data rendered by PastEditionsPage. */
export const buildEdition = (rows: string[][]): Edition | null => {
	const [header, ...body] = rows;
	if (!header) return null;

	const columns = {
		type: findColumn(header, "type"),
		order: findColumn(header, "order"),
		title: findColumn(header, "title"),
		value: findColumn(header, "value"),
		description: findColumn(header, "description"),
		photo: findColumn(header, "photo"),
		placement: findColumn(header, "placement"),
		members: findColumn(header, "members"),
		runnerUp: findColumn(header, "runner_up"),
		mentions: findColumn(header, "mentions"),
	};
	if (Object.values(columns).some((column) => column < 0)) return null;

	const getCell = (row: string[], column: number) => (row[column] ?? "").trim();

	const data: SheetRow[] = body
		.map((row, index) => {
			const orderValue = Number.parseFloat(getCell(row, columns.order));
			return {
				type: getCell(row, columns.type).toLowerCase(),
				order: Number.isFinite(orderValue) ? orderValue : index + 1,
				title: getCell(row, columns.title),
				value: getCell(row, columns.value),
				description: getCell(row, columns.description),
				photo: getCell(row, columns.photo),
				placement: getCell(row, columns.placement),
				members: splitList(getCell(row, columns.members)),
				runnerUp: getCell(row, columns.runnerUp),
				mentions: splitList(getCell(row, columns.mentions)),
			};
		})
		.filter((row) => row.type && row.title)
		.sort((a, b) => a.order - b.order);

	const meta = data.find((row) => row.type === "meta");
	if (!meta?.title || !meta.description || !meta.photo) return null;

	const sectionTitles: Edition["sectionTitles"] = {
		stats: "",
		journey: "",
		results: "",
		partners: "",
		recordings: "",
	};
	const sectionKeys = Object.keys(sectionTitles) as Array<
		keyof Edition["sectionTitles"]
	>;
	for (const row of data.filter((item) => item.type === "section")) {
		const key = sectionKeys.find((section) => section === row.title);
		if (key && row.value) sectionTitles[key] = row.value;
	}
	if (sectionKeys.some((key) => key !== "journey" && !sectionTitles[key]))
		return null;

	const entriesOf = (type: string) => data.filter((row) => row.type === type);

	return {
		title: meta.title,
		summary: meta.description,
		photo: meta.photo,
		sectionTitles,
		stats: entriesOf("stat").map((row) => [row.value, row.title]),
		journey: entriesOf("journey").map((row) => [row.title, row.description]),
		partners: entriesOf("partner").map((row) => ({
			name: row.title,
			role: row.description,
			logo: row.photo,
		})),
		recordings: entriesOf("recording").map((row) => [row.title, row.value]),
		results: entriesOf("result").map((row) => ({
			track: row.title,
			winner: row.value,
			placement: row.placement,
			solution: row.description,
			members: row.members,
			photo: row.photo,
			runnerUp: row.runnerUp,
			mentions: row.mentions,
		})),
	};
};

const readSaved = (): Edition | null => {
	try {
		const raw = localStorage.getItem(SAVED_KEY);
		return raw ? (JSON.parse(raw) as Edition) : null;
	} catch {
		return null;
	}
};

/** Shows the last saved edition immediately, then refreshes it from the sheet. */
export const useEdition = (): Edition | null => {
	const [edition, setEdition] = useState<Edition | null>(readSaved);

	useEffect(() => {
		const controller = new AbortController();

		fetchSheetRows(SHEET_ID, TAB_NAME, controller.signal)
			.then((rows) => {
				const data = buildEdition(rows);
				if (!data) {
					throw new Error("Past editions sheet has no usable edition data.");
				}

				setEdition(data);
				try {
					localStorage.setItem(SAVED_KEY, JSON.stringify(data));
				} catch {
					/* storage unavailable */
				}
			})
			.catch((error: unknown) => {
				if (error instanceof Error && error.name === "AbortError") return;
				console.error(
					"Failed to load past editions from Google Sheets.",
					error,
				);
			});

		return () => controller.abort();
	}, []);

	return edition;
};
