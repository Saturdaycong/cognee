"use client";

import type { DatasetProcessing } from "@/modules/datasets/useDatasetProcessing";
import { fmtCount } from "@/utils/formatCount";

export default function ProcessingSummary({ data, failed, running, error, onRefresh }: {
  data?: DatasetProcessing;
  failed: boolean;
  running: boolean;
  error: boolean;
  onRefresh: () => void;
}) {
  const percent = data?.total ? Math.round(data.completed / data.total * 100) : 0;
  return (
    <section aria-label="处理进度" style={{ padding: "14px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, justifyContent: "space-between" }}>
        <strong style={{ fontSize: 13, color: "#EDECEA" }}>
          {data ? `${fmtCount(data.completed)} / ${fmtCount(data.total)} 已就绪可搜索` : error ? "处理进度不可用" : "正在加载处理进度…"}
        </strong>
        <button type="button" onClick={onRefresh} title="刷新处理进度" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "3px 10px", fontSize: 11, color: "#EDECEA", cursor: "pointer" }}>刷新</button>
      </div>
      {data && <>
        <div role="progressbar" aria-label="可搜索的条目" aria-valuenow={data.completed} aria-valuemin={0} aria-valuemax={data.total || 1} style={{ height: 5, borderRadius: 4, overflow: "hidden", background: "rgba(255,255,255,0.1)", margin: "10px 0" }}>
          <div style={{ height: "100%", width: `${percent}%`, background: "#BC9BFF", transition: "width 250ms" }} />
        </div>
        <div style={{ fontSize: 12, color: "rgba(237,236,234,0.7)" }}>
          {fmtCount(data.pending)} 项剩余
          {running ? " · 正在处理" : failed ? " · 上次处理运行失败" : data.pending > 0 ? " · 尚未就绪可搜索" : data.total > 0 ? " · 所有已导入项均已处理" : " · 尚未导入任何条目"}
        </div>
      </>}
      <p style={{ fontSize: 11, color: error ? "#FBBF24" : "rgba(237,236,234,0.5)", margin: "6px 0 0" }}>
        {error ? "无法刷新进度。正在显示最后一次可用的计数。" : "每 5 秒更新一次。计数涵盖已导入项；数据源同步期间可能还会有更多项到达。"}
      </p>
    </section>
  );
}
