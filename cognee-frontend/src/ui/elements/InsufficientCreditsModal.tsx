"use client";

import { useRouter } from "next/navigation";
import { Loader } from "@mantine/core";
import { trackEvent } from "@/modules/analytics";

export interface AutoRechargeModalInfo {
  enabled: boolean;
  lastError: string | null;
}

interface InsufficientCreditsModalProps {
  isOpen: boolean;
  operation: string | null;
  remainingUsd: number | null;
  isLoadingBalance: boolean;
  autoRecharge: AutoRechargeModalInfo | null;
  // While true, autoRecharge's current value (including a leftover null from
  // a previous tenant) must not be treated as a confident answer — show a
  // neutral message instead of asserting the wrong thing.
  autoRechargeLoading: boolean;
  onClose: () => void;
}

const OPERATION_LABELS: Record<string, string> = {
  remember: "上传",
  cognify: "处理",
  improve: "处理",
  search: "搜索",
  recall: "搜索",
};

// Fed by InsufficientCreditsProvider, which is the single mount point that
// listens for 402s across every pod call (upload, cognify, search, recall,
// improve) — no page wires this modal itself.
export default function InsufficientCreditsModal({
  isOpen,
  operation,
  remainingUsd,
  isLoadingBalance,
  autoRecharge,
  autoRechargeLoading,
  onClose,
}: InsufficientCreditsModalProps): React.ReactElement | null {
  const router = useRouter();

  if (!isOpen) return null;

  const actionLabel = operation ? OPERATION_LABELS[operation] ?? operation : "此操作";

  function goToBilling(): void {
    trackEvent({ pageName: "Insufficient Credits Modal", eventName: "insufficient_credits_billing_clicked", additionalProperties: { operation: operation ?? "unknown" } });
    onClose();
    router.push("/billing");
  }

  function handleDismiss(): void {
    trackEvent({ pageName: "Insufficient Credits Modal", eventName: "insufficient_credits_modal_dismissed", additionalProperties: { operation: operation ?? "unknown" } });
    onClose();
  }

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={handleDismiss}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: "rgba(15,15,15,0.92)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: 24, width: 420, display: "flex", flexDirection: "column", gap: 16, boxShadow: "0 16px 48px rgba(0,0,0,0.12)" }}
      >
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#EDECEA", margin: 0 }}>
          积分不足，无法执行{actionLabel}
        </h2>
        {/* While autoRechargeLoading, we genuinely don't know the tenant's
            auto-recharge state yet, so this branch must not assert either
            "it's on" or "it's off" — both are confident claims that could
            flip a moment later once the fetch resolves. */}
        {autoRechargeLoading ? (
          <p style={{ fontSize: 13, color: "rgba(237,236,234,0.55)", margin: 0 }}>
            正在检查你工作区的积分余额…
          </p>
        ) : autoRecharge?.enabled && autoRecharge.lastError ? (
          <p style={{ fontSize: 13, color: "#FCA5A5", margin: 0 }}>
            自动充值已开启，但上次自动扣费失败：{autoRecharge.lastError} 请手动添加
            积分，或在账单页面更新你的银行卡。
          </p>
        ) : autoRecharge?.enabled ? (
          <p style={{ fontSize: 13, color: "rgba(237,236,234,0.55)", margin: 0 }}>
            自动充值已开启 — 充值可能需要几分钟。请稍后重试，或在账单页面添加
            积分以立即继续。
          </p>
        ) : (
          <p style={{ fontSize: 13, color: "rgba(237,236,234,0.55)", margin: 0 }}>
            你的工作区剩余积分不足。请在账单页面添加积分以继续。
          </p>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "1px solid rgba(101,16,244,0.45)", background: "rgba(101,16,244,0.08)" }}>
          <span style={{ fontSize: 12, color: "rgba(237,236,234,0.55)" }}>当前余额</span>
          <span style={{ flex: 1, textAlign: "right", fontSize: 15, fontWeight: 700, color: "#EDECEA", fontVariantNumeric: "tabular-nums" }}>
            {isLoadingBalance ? <Loader size={14} color="#EDECEA" /> : remainingUsd !== null ? `$${remainingUsd.toFixed(2)}` : "—"}
          </span>
        </div>

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button
            onClick={handleDismiss}
            className="cursor-pointer"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, color: "rgba(237,236,234,0.7)", fontFamily: "inherit" }}
          >
            关闭
          </button>
          <button
            onClick={goToBilling}
            className="cursor-pointer"
            style={{ background: "#6510F4", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, color: "#fff", fontFamily: "inherit" }}
          >
            前往账单
          </button>
        </div>
      </div>
    </div>
  );
}
