import { useEffect, useState } from "react";
import { fetchSheetRows, findColumn } from "@/lib/sheet";

const SHEET_ID = "1yo7ImeRT_2Fhz6m3wcKtEv2k7KV7wkjcsBLdVgZvcd4";
const TAB_NAME = "about";
const SAVED_KEY = "about-v1";

export type AboutButton = {
	label: string;
	href: string;
};

export type AboutContent = {
	eyebrow: string;
	title: string;
	subtitle: string;
	body: string;
	video: string;
	buttons: AboutButton[];
};

/**
 * About tab `about`, first row = headers:
 *
 *   eyebrow | title | subtitle | body | video | btn1_label | btn1_link | btn2_label | btn2_link
 *
 * Only the first data row is used. Rows with empty title or body are skipped.
 * `video` is a direct video file URL (mp4/webm).
 */
export const buildAboutContent = (rows: string[][]): AboutContent | null => {
	const [header, ...body] = rows;
	if (!header) return null;

	const columns = {
		eyebrow: findColumn(header, "eyebrow"),
		title: findColumn(header, "title"),
		subtitle: findColumn(header, "subtitle"),
		body: findColumn(header, "body"),
		video: findColumn(header, "video"),
		btn1Label: findColumn(header, "btn1_label"),
		btn1Link: findColumn(header, "btn1_link"),
		btn2Label: findColumn(header, "btn2_label"),
		btn2Link: findColumn(header, "btn2_link"),
	};

	if (columns.title < 0 || columns.body < 0) return null;

	const row = body[0];
	if (!row) return null;

	const getCell = (column: number) => (row[column] ?? "").trim();

	const title = getCell(columns.title);
	const bodyText = getCell(columns.body);
	if (!title || !bodyText) return null;

	const buttons: AboutButton[] = [];
	const addButton = (labelColumn: number, linkColumn: number) => {
		const label = getCell(labelColumn);
		const href = getCell(linkColumn);
		if (label && href) buttons.push({ label, href });
	};
	if (columns.btn1Label >= 0 && columns.btn1Link >= 0) {
		addButton(columns.btn1Label, columns.btn1Link);
	}
	if (columns.btn2Label >= 0 && columns.btn2Link >= 0) {
		addButton(columns.btn2Label, columns.btn2Link);
	}

	return {
		eyebrow: getCell(columns.eyebrow),
		title,
		subtitle: getCell(columns.subtitle),
		body: bodyText,
		video: getCell(columns.video),
		buttons,
	};
};

const readSaved = (): AboutContent | null => {
	try {
		const raw = localStorage.getItem(SAVED_KEY);
		return raw ? (JSON.parse(raw) as AboutContent) : null;
	} catch {
		return null;
	}
};

/**
 * Returns the about content. Shows the last saved copy first, then fetches the
 * sheet on every load. If the fetch fails, the saved copy stays.
 */
export const useAbout = (): AboutContent | null => {
	const [content, setContent] = useState<AboutContent | null>(readSaved);

	useEffect(() => {
		const controller = new AbortController();

		fetchSheetRows(SHEET_ID, TAB_NAME, controller.signal)
			.then((rows) => {
				const data = buildAboutContent(rows);
				if (!data) return;

				setContent(data);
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

	return content;
};
