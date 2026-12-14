
import { useEffect, useState } from "react";
import { fetchSheetRows, findColumn } from "@/lib/sheet";

const SHEET_ID = "1yo7ImeRT_2Fhz6m3wcKtEv2k7KV7wkjcsBLdVgZvcd4";
const TAB_NAME = "terms_conditions";
const CACHE_KEY = "terms-conditions-v1";

export type TermsCondition = string;

const readSavedTerms = (): TermsCondition[] => {
	try {
		const saved = localStorage.getItem(CACHE_KEY);

		if (!saved) return [];

		const parsed: unknown = JSON.parse(saved);

		return Array.isArray(parsed) &&
			parsed.every((item) => typeof item === "string")
			? parsed
			: [];
	} catch {
		return [];
	}
};

export const useTermsConditions = () => {
	const [terms, setTerms] = useState<TermsCondition[]>(readSavedTerms);

	useEffect(() => {
		const controller = new AbortController();

		const loadTerms = async () => {
			try {
				const rows = await fetchSheetRows(
					SHEET_ID,
					TAB_NAME,
					controller.signal,
				);

				if (controller.signal.aborted || rows.length === 0) return;

				const conditionIndex = findColumn(rows[0], "conditions");

				if (conditionIndex === -1) {
					console.error(
						"Terms & Conditions: condition column not found.",
					);
					return;
				}

				const fetchedTerms = rows
					.slice(1)
					.map((row) => row[conditionIndex]?.trim() || "")
					.filter(Boolean);

				setTerms(fetchedTerms);

				try {
					localStorage.setItem(CACHE_KEY, JSON.stringify(fetchedTerms));
				} catch (error) {
					console.error("Failed to cache Terms & Conditions:", error);
				}
			} catch (error) {
				if (controller.signal.aborted) return;

				console.error("Failed to load Terms & Conditions:", error);
			}
		};

		loadTerms();

		return () => controller.abort();
	}, []);

	return terms;
};
