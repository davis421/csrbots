import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import {
  BUILDINGS,
  FILING_WINDOW,
  PRIOR_PERIOD,
  REPORTING_PERIOD,
  type Building,
} from "../lib/buildings.js";

const inputSchema = z.object({
  borough: z.enum(["Manhattan", "Bronx"]).optional(),
  block: z.number().int().positive().optional(),
  lot: z.number().int().positive().optional(),
  addressContains: z.string().trim().min(1).optional(),
});

type ListBuildingsResult = {
  source: string;
  filingWindow: string;
  reportingPeriod: string;
  priorPeriod: string;
  infestationCounts: "missing";
  count: number;
  buildings: Building[];
  note: string | null;
};

export default defineTool({
  description:
    "List CSR portfolio buildings for the annual HPD bedbug filing. Filter by borough, block, lot, or an address fragment. Returns BBL, unit count, and the prior-period filing date. Does not return infestation counts or passwords.",
  execution: "server",
  effect: "read",
  inputSchema,
  execute(input): ListBuildingsResult {
    const needle = input.addressContains?.toLowerCase();
    const buildings = BUILDINGS.filter((building) => {
      if (input.borough !== undefined && building.borough !== input.borough) {
        return false;
      }
      if (input.block !== undefined && building.block !== input.block) {
        return false;
      }
      if (input.lot !== undefined && building.lot !== input.lot) {
        return false;
      }
      if (needle !== undefined) {
        const haystack = [building.address, building.aka, building.portalDisplayAddress]
          .filter((part) => part !== null)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(needle)) {
          return false;
        }
      }
      return true;
    }).map((building) => ({ ...building }));

    return {
      source:
        "CSR master list file 3.1.26 (17 buildings; last modified 2026-07-23). Prior-period filing dates were read from the HPD portal on 2026-12-01. This list has no passwords and no infestation counts.",
      filingWindow: FILING_WINDOW,
      reportingPeriod: REPORTING_PERIOD,
      priorPeriod: PRIOR_PERIOD,
      infestationCounts: "missing",
      count: buildings.length,
      buildings,
      note:
        buildings.length === 0 ? "No CSR building matched those filters." : null,
    };
  },
});
