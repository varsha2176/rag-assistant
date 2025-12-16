"use client";

export default function ChatInput({ onSend }: any) {
  return (
    <input
      placeholder="Ask something..."
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          onSend((e.target as HTMLInputElement).value);
          (e.target as HTMLInputElement).value = "";
        }
      }}
      style={{
        width: "100%",
        padding: 12,
        marginTop: 10,
        borderRadius: 6,
      }}
    />
  );
}
