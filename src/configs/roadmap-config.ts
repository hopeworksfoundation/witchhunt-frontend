import { useEffect, useState } from "react";
import { fetchSheetRows, findColumn } from "@/lib/sheet";

const SHEET_ID = "1yo7ImeRT_2Fhz6m3wcKtEv2k7KV7wkjcsBLdVgZvcd4";
const TAB_NAME = "roadmap";
const CACHE_KEY = "roadmap-v1";

export interface TimelineItem {
	date: string;
	title: string;
	description: string;
}

const readSavedRoadmap = (): TimelineItem[] => {
	try {
		const saved = localStorage.getItem(CACHE_KEY);

		if (!saved) return [];

		const parsed: unknown = JSON.parse(saved);

		return Array.isArray(parsed) &&
			parsed.every(
				(item) =>
					typeof item.date === "string" &&
					typeof item.title === "string" &&
					typeof item.description === "string",
			)
			? parsed
			: [];
	} catch {
		return [];
	}
};

export const useRoadmap = () => {
	const [timeline, setTimeline] = useState<TimelineItem[]>(readSavedRoadmap);

	useEffect(() => {
		const controller = new AbortController();

		const loadRoadmap = async () => {
			try {
				const rows = await fetchSheetRows(
					SHEET_ID,
					TAB_NAME,
					controller.signal,
				);

				if (controller.signal.aborted || rows.length === 0) return;

				const dateIndex = findColumn(rows[0], "date");
				const titleIndex = findColumn(rows[0], "title");
				const descriptionIndex = findColumn(rows[0], "description");

				if (dateIndex === -1 || titleIndex === -1 || descriptionIndex === -1) {
					console.error("Roadmap: Required columns not found.");
					return;
				}

				const fetchedTimeline = rows
					.slice(1)
					.map((row) => ({
						date: row[dateIndex]?.trim() || "",
						title: row[titleIndex]?.trim() || "",
						description: row[descriptionIndex]?.trim() || "",
					}))
					.filter((item) => item.date || item.title || item.description);

				setTimeline(fetchedTimeline);

				try {
					localStorage.setItem(CACHE_KEY, JSON.stringify(fetchedTimeline));
				} catch (error) {
					console.error("Failed to cache Roadmap:", error);
				}
			} catch (error) {
				if (controller.signal.aborted) return;

				console.error("Failed to load Roadmap:", error);
			}
		};

		loadRoadmap();

		return () => controller.abort();
	}, []);

	return timeline;
};
