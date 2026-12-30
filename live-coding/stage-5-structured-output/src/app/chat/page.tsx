import { Chat } from "./chat";

export const metadata = { title: "AI 助理" };

export default function ChatPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">AI 助理</h1>
      <Chat />
    </section>
  );
}
