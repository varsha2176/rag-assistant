export default function MessageBubble({ role, text }: any) {
  return (
    <div
      style={{
        margin: "8px 0",
        color: role === "user" ? "#38bdf8" : "#22c55e",
      }}
    >
      <b>{role}:</b> {text}
    </div>
  );
}
