// Shared Google Sheet helpers. Generic on purpose: no section-specific rules here.

/** Splits CSV text into rows of cells. Handles quotes, commas and line breaks inside quotes. */
export const parseCsv = (text: string): string[][] => {
	const rows: string[][] = [];
	let row: string[] = [];
	let cell = "";
	let inQuotes = false;

	for (let i = 0; i < text.length; i++) {
		const ch = text[i];
		if (inQuotes) {
			if (ch === '"' && text[i + 1] === '"') {
				cell += '"';
				i++;
			} else if (ch === '"') {
				inQuotes = false;
			} else {
				cell += ch;
			}
		} else if (ch === '"') {
			inQuotes = true;
		} else if (ch === ",") {
			row.push(cell);
			cell = "";
		} else if (ch === "\n" || ch === "\r") {
			if (ch === "\r" && text[i + 1] === "\n") i++;
			row.push(cell);
			rows.push(row);
			row = [];
			cell = "";
		} else {
			cell += ch;
		}
	}
	if (cell !== "" || row.length) {
		row.push(cell);
		rows.push(row);
	}
	return rows.filter((r) => r.some((c) => c.trim() !== ""));
};

/** Builds the CSV link for one tab of a sheet. The tab is found by name. */
export const sheetTabUrl = (sheetId: string, tabName: string): string =>
	`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;

/** Fetches one tab and returns its rows as plain text cells. The first row is the header. */
export const fetchSheetRows = async (
	sheetId: string,
	tabName: string,
	signal?: AbortSignal,
): Promise<string[][]> => {
	const res = await fetch(sheetTabUrl(sheetId, tabName), {
		signal,
		cache: "no-store",
	});
	if (!res.ok) throw new Error(`Sheet request failed: ${res.status}`);
	return parseCsv(await res.text());
};

/** Finds a column by header name, ignoring capitals and extra spaces. Returns -1 if missing. */
export const findColumn = (header: string[], name: string): number =>
	header.findIndex((h) => h.trim().toLowerCase() === name.toLowerCase());
