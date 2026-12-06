"use client";

import React from "react";
import type { PipelineRun, SessionRow } from "@/modules/sessions/getSessions";
import type { TenantHourlyCosts } from "@/modules/billing/getTenantHourlyCosts";
import { AsciiFrame } from "./AsciiFrame";
import { FONT, T } from "./mono";
import type { DashRange } from "./RangeToggle";

/** Open-source stub — the spend/savings chart is priced off the tenant's real
 *  billing data and is a Cognee Cloud feature. Renders a text-only notice
 *  instead of syncing the real chart. */

interface CostPanelProps {
  sessions: SessionRow[];
  runs: PipelineRun[];
  balanceUsd: number | null;
  range: DashRange;
  onRangeChange: (range: DashRange) => void;
  hourlyCosts?: TenantHourlyCosts | null;
  onViewBreakdown?: () => void;
  // Unused by the notice, but declared: OverviewPage syncs and passes them, and
  // a stub whose props lag the real panel fails the synced type-check gate.
  updatedAt: number;
  loading: boolean;
  runsTruncated: boolean;
  sessionsTruncated: boolean;
}

export function CostPanel(_props: CostPanelProps): React.ReactElement {
  return (
    <AsciiFrame label="费用节省" minHeight={260}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, textAlign: "center", padding: 20 }}>
        <span style={{ ...FONT, fontSize: 14, fontWeight: 500, color: T.text }}>
          费用节省是 Cognee Cloud 功能
        </span>
        <span style={{ ...FONT, fontSize: 13, color: T.muted, maxWidth: 320 }}>
          使用 API 构建你自己的仪表盘，或使用 Cognee Cloud 中的托管版本。
        </span>
        <a
          href="https://www.cognee.ai"
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...FONT, marginTop: 4, background: T.lavender, color: "#000000", borderRadius: 8, padding: "8px 20px", fontSize: 13, fontWeight: 600, textDecoration: "none" }}
        >
          打开 Cognee Cloud
        </a>
      </div>
    </AsciiFrame>
  );
}
