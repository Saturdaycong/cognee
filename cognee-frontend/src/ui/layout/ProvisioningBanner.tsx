"use client";

/**
 * Slim sticky banner shown at the top of the app shell while the tenant pod is
 * still provisioning (`!tenantReady`). Derived from context per-render, so it
 * survives a page refresh and clears automatically when the pod comes online.
 *
 * Suppressed only where WorkspaceWaking is on screen saying the same thing.
 * On the routes that have no waking screen — settings, members, integrations,
 * billing and the rest — this banner is the only signal a wake is running, so
 * it stays and takes the wake wording instead.
 */
export default function ProvisioningBanner({ waking = false }: { waking?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 16px",
        background: "rgba(188,155,255,0.12)",
        borderBottom: "1px solid rgba(188,155,255,0.25)",
        flexShrink: 0,
      }}
    >
      <style>{`@keyframes provbanner-spin { to { transform: rotate(360deg); } }`}</style>
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: "50%",
          border: "2px solid rgba(237,236,234,0.2)",
          borderTopColor: "#BC9BFF",
          animation: "provbanner-spin 0.8s linear infinite",
          flexShrink: 0,
        }}
      />
      <span role="status" aria-live="polite" style={{ fontSize: 13, color: "#EDECEA" }}>
        {waking
          ? "正在唤醒你的工作区——它在一段空闲后进入了休眠。数据没有丢失，预计不到一分钟即可恢复。"
          : "正在设置你的工作区——可能需要一分钟。就绪后部分功能将解锁。"}
      </span>
    </div>
  );
}
