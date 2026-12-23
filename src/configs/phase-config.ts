
import { useEffect, useState } from "react";
import { fetchSheetRows, findColumn } from "../lib/sheet";

const SHEET_ID = "1yo7ImeRT_2Fhz6m3wcKtEv2k7KV7wkjcsBLdVgZvcd4";
const TAB_NAME = "phase_config";
const CACHE_KEY = "witchhunt-active-phase";
const REFRESH_INTERVAL = 60_000;

export type HackathonPhase =
  | "pre-registration"
  | "registration"
  | "idea-submission"
  | "shortlisting"
  | "final-hackathon";

const DEFAULT_PHASE: HackathonPhase = "pre-registration";

const VALID_PHASES: HackathonPhase[] = [
  "pre-registration",
  "registration",
  "idea-submission",
  "shortlisting",
  "final-hackathon",
];

function isValidPhase(value: string): value is HackathonPhase {
  return VALID_PHASES.includes(value as HackathonPhase);
}

function readCachedPhase(): HackathonPhase {
  try {
    const cached = localStorage.getItem(CACHE_KEY);

    if (cached && isValidPhase(cached)) {
      return cached;
    }
  } catch (error) {
    console.warn("Unable to read cached phase:", error);
  }

  return DEFAULT_PHASE;
}

function getPhaseFromRows(rows: string[][]): HackathonPhase {
  console.log("Processing phase rows:", rows);

  if (rows.length < 2) {
    throw new Error("Phase configuration is empty.");
  }

  const keyIndex = findColumn(rows[0], "key");
  const valueIndex = findColumn(rows[0], "value");

  if (keyIndex === -1 || valueIndex === -1) {
    throw new Error("Missing key or value columns.");
  }

  const phaseRow = rows.slice(1).find(
    (row) => row[keyIndex]?.trim() === "active_phase"
  );

  const phase = phaseRow?.[valueIndex]?.trim();

  console.log("Phase value found in sheet:", phase);

  if (!phase || !isValidPhase(phase)) {
    throw new Error(`Invalid active phase: ${phase}`);
  }

  return phase;
}

export function usePhaseConfig() {
  const [activePhase, setActivePhase] =
    useState<HackathonPhase>(readCachedPhase);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let fetching = false;

    async function loadPhase() {
      if (fetching || controller.signal.aborted) return;

      fetching = true;

      try {
        console.log("Fetching phase configuration from Google Sheets...");

        const rows = await fetchSheetRows(
          SHEET_ID,
          TAB_NAME,
          controller.signal
        );

        console.log("Fetched phase rows:", rows);

        const phase = getPhaseFromRows(rows);

        console.log("Active phase:", phase);

        setActivePhase(phase);

        try {
          localStorage.setItem(CACHE_KEY, phase);
          console.log("Active phase saved to localStorage:", phase);
        } catch (error) {
          console.warn("Unable to save active phase:", error);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Unable to fetch active phase:", error);
        }
      } finally {
        fetching = false;

        if (!controller.signal.aborted) {
          setLoading(false);
          console.log("Phase configuration loading completed.");
        }
      }
    }

    loadPhase();

    const intervalId = window.setInterval(
      loadPhase,
      REFRESH_INTERVAL
    );

    return () => {
      window.clearInterval(intervalId);
      controller.abort();
    };
  }, []);

  return {
    activePhase,
    loading,
  };
}
