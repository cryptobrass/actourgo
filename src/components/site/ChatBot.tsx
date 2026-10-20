import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { company, tours } from "@/lib/data";

type Msg = { from: "bot" | "user"; text: string };

function reply(q: string): string {
  const t = q.toLowerCase();
  if (/(hi|hello|hey)\b/.test(t)) return "Hello! 👋 Where would you love to travel next?";
  if (/price|cost|cheap|budget/.test(t)) return `Our tours start from £${Math.min(...tours.map((x) => x.price))}. The Scottish Highlands Explorer is our best value trip!`;
  if (/honeymoon|romantic|maldives/.test(t)) return "For honeymoons we recommend the Tropical Lagoon Retreat in the Maldives — 7 nights of overwater bliss from £2,890.";
  if (/japan|kyoto/.test(t)) return "Kyoto Autumn Trails is 8 days of temples, tea and maple leaves, from £2,190.";
  if (/contact|phone|call|email|address|office/.test(t)) return `You can reach us on ${company.phone}, ${company.email}, or visit us at ${company.address}.`;
  if (/book|reserve/.test(t)) return "Great! Head to our Contact page or tell me your destination and dates and an agent will follow up.";
  if (/tour|trip|destination/.test(t)) return `Popular right now: ${tours.slice(0, 3).map((x) => x.title).join(", ")}. Want details on any?`;
  if (/thank/.test(t)) return "You're welcome! Happy travels 🌿";
  return "Thanks for your message! A travel specialist will get back to you shortly. Meanwhile, ask me about prices, honeymoons, tours or how to contact us.";
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi, I'm Ava from Actour GO 🌍 How can I help you plan your trip?" }]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "user", text }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, { from: "bot", text: reply(text) }]), 600);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-4 w-[340px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border bg-card shadow-brand">
          <div className="bg-gradient-brand p-4 text-primary-foreground flex items-center justify-between">
            <div>
              <p className="font-semibold">Actour GO Assistant</p>
              <p className="text-xs opacity-80">Typically replies instantly</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X className="h-5 w-5" /></button>
          </div>
          <div className="h-80 overflow-y-auto p-4 space-y-3 bg-muted/40">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : ""}`}>
                <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.from === "user" ? "bg-primary text-primary-foreground" : "bg-card border"}`}>{m.text}</div>
              </div>
            ))}
            <div ref={end} />
          </div>
          <div className="flex flex-wrap gap-2 px-3 pt-2">
            {["Tour prices", "Honeymoon", "Contact"].map((s) => (
              <button key={s} onClick={() => send(s)} className="rounded-full border px-3 py-1 text-xs hover:bg-accent">{s}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 p-3">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a message…" className="flex-1 rounded-full border bg-background px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
            <button type="submit" className="grid h-10 w-10 place-items-center rounded-full bg-gradient-brand text-primary-foreground" aria-label="Send"><Send className="h-4 w-4" /></button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label="Open chat" className="ml-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-brand text-primary-foreground shadow-brand hover:scale-105 transition-transform">
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}
