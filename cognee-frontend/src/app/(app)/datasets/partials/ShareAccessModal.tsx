"use client";

import { useCallback, useMemo, useState, type ReactElement } from "react";
import ModalShell from "@/ui/elements/ModalShell";
import { ACCESS_LEVELS, levelFor, type AccessLevel } from "@/modules/permissions/accessLevels";
import changeDatasetAccess from "@/modules/permissions/changeDatasetAccess";
import { useCogniInstance } from "@/modules/tenant/TenantProvider";
import { BORDER_SOFT, TEXT, TEXT_FAINT, ghostButtonStyle, primaryButtonStyle, selectStyle } from "@/ui/elements/panelTokens";
import AccessLevelSelect from "@/ui/elements/AccessLevelSelect";
import { notifyFailure } from "@/utils/memberNotifications";
import { modalHintStyle, modalTitleStyle } from "@/ui/elements/modalStyles";
import useShareCandidates, { WORKSPACE_LABEL, type ShareCandidate } from "@/app/(app)/datasets/partials/useShareCandidates";
import type { DatasetAccess } from "@/modules/permissions/types";

interface Grant {
  principalId: string;
  label: string;
  level: AccessLevel | null;
}

interface ShareAccessModalProps {
  datasetId: string;
  datasetName: string;
  access: DatasetAccess;
  tenantId: string | null;
  onClose: () => void;
  /** Called once a change has gone through, so the lists behind this can re-read. */
  onChanged: () => void;
}

function grantsOf(access: DatasetAccess, labels: ReadonlyMap<string, string>): Grant[] {
  return (access.sharedWith ?? [])
    // The owner and their agents are not "shared with"; they are the owner.
    .filter((grant) => grant.principalId !== access.ownerId && grant.parentUserId === null)
    .map((grant) => ({
      principalId: grant.principalId,
      label: grant.principalType === "tenant" ? WORKSPACE_LABEL : (grant.name ?? labels.get(grant.principalId) ?? "未知"),
      level: levelFor(grant.permissions),
    }));
}

/**
 * Who has a dataset and at which level, and the way to give it to someone else:
 * a person in the workspace, a group, or everyone. Each change shows at once and is
 * sent to the pod; a refusal puts the list back to what the pod holds.
 */
export default function ShareAccessModal({
  datasetId, datasetName, access, tenantId, onClose, onChanged,
}: ShareAccessModalProps): ReactElement {
  const { cogniInstance } = useCogniInstance();
  const candidates = useShareCandidates();
  const labels = useMemo(() => new Map((candidates ?? []).map((c) => [c.id, c.label])), [candidates]);
  const [local, setLocal] = useState<Grant[] | null>(null);
  const grants = local ?? grantsOf(access, labels);
  const [pick, setPick] = useState("");
  const [level, setLevel] = useState<AccessLevel>("view");

  const change = useCallback(async (principalId: string, label: string, target: AccessLevel | null): Promise<void> => {
    if (!cogniInstance) return;
    const others = grants.filter((grant) => grant.principalId !== principalId);
    setLocal(target ? [...others, { principalId, label, level: target }] : others);
    try {
      await changeDatasetAccess(principalId, datasetId, target, cogniInstance);
    } catch (e) {
      notifyFailure(target ? "访问权限未更改" : "访问权限未移除", e);
      setLocal(null);
    }
    onChanged();
  }, [cogniInstance, datasetId, grants, onChanged]);

  const options: ShareCandidate[] = (candidates ?? []).filter(
    (candidate) => candidate.id !== access.ownerId && !grants.some((grant) => grant.principalId === candidate.id),
  );
  const chosen = options.find((candidate) => candidate.id === pick);

  return (
    <ModalShell onClose={onClose} label={`共享 ${datasetName}`} width={520}>
      <div>
        <h2 style={modalTitleStyle}>共享 {datasetName}</h2>
        <p style={modalHintStyle}>在你共享之前保持私有。可以将相同的访问权限授予某个人、某个组或整个工作区。</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", border: `1px solid ${BORDER_SOFT}`, borderRadius: 10 }}>
        {grants.length === 0 && <div style={{ padding: 16, fontSize: 13, color: TEXT_FAINT }}>只有你可以打开此数据集。</div>}
        {grants.map((grant, index) => (
          <div key={grant.principalId} className="flex items-center gap-3"
            style={{ padding: "10px 14px", borderTop: index === 0 ? "none" : `1px solid ${BORDER_SOFT}` }}>
            <span className="flex-1 min-w-0 truncate" style={{ fontSize: 14, color: TEXT }}>{grant.label}</span>
            <AccessLevelSelect value={grant.level} disabled={!cogniInstance} label={`${grant.label} 的访问权限`}
              onChange={(next) => void change(grant.principalId, grant.label, next)} />
            <button style={ghostButtonStyle} aria-label={`移除 ${grant.label}`}
              onClick={() => void change(grant.principalId, grant.label, null)}>移除</button>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <select aria-label="共享给" value={pick} onChange={(event) => setPick(event.target.value)}
          disabled={candidates === null} style={{ ...selectStyle, flex: 1, minWidth: 0 }}>
          <option value="">{candidates === null ? "加载中…" : "添加个人、组或所有人…"}</option>
          {options.map((candidate) => (
            <option key={candidate.id} value={candidate.id}>
              {candidate.kind === "role" ? `组：${candidate.label}` : candidate.label}
            </option>
          ))}
        </select>
        <AccessLevelSelect value={level} disabled={false} label="新访问权限的级别" onChange={setLevel} />
        <button style={primaryButtonStyle} disabled={!chosen || !tenantId}
          onClick={() => { if (chosen) { void change(chosen.id, chosen.label, level); setPick(""); } }}>
          共享
        </button>
      </div>
      <p style={{ ...modalHintStyle, margin: 0 }}>
        {ACCESS_LEVELS.map((entry) => `${entry.label}: ${entry.hint.toLowerCase()}`).join(" · ")}
      </p>
    </ModalShell>
  );
}
