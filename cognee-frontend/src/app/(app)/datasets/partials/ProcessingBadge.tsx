export default function ProcessingBadge({ completed }: { completed?: boolean }) {
  if (completed === undefined) return null;
  return <span style={{ fontSize: 11, whiteSpace: "nowrap", color: completed ? "#86EFAC" : "#FCD34D" }} title={completed ? "已处理，可以搜索" : "尚未成功处理；可能正在等待、处理中，或受到某次失败运行的影响"}>
    {completed ? "就绪" : "未就绪"}
  </span>;
}
