import { useMemo, useRef, useState } from "react";
import ChatInput from "@/components/floatchat/ChatInput";
import MessageBubble from "@/components/floatchat/MessageBubble";
import Sidebar from "@/components/floatchat/Sidebar";
import TypingIndicator from "@/components/floatchat/TypingIndicator";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RTooltip,
  ResponsiveContainer,
} from "recharts";

interface Message {
  id: string;
  role: "user" | "assistant";
  text?: string;
  status?: "sent" | "processing" | "verified";
  withChart?: boolean;
  createdAt: string;
}

const initialData = [
  { t: "Jan", temp: 22.1 },
  { t: "Feb", temp: 22.6 },
  { t: "Mar", temp: 23.0 },
  { t: "Apr", temp: 24.2 },
  { t: "May", temp: 25.3 },
  { t: "Jun", temp: 26.1 },
  { t: "Jul", temp: 26.4 },
  { t: "Aug", temp: 26.0 },
  { t: "Sep", temp: 25.2 },
  { t: "Oct", temp: 24.3 },
  { t: "Nov", temp: 23.1 },
  { t: "Dec", temp: 22.4 },
];

export default function Index() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m0",
      role: "assistant",
      status: "verified",
      text:
        "Hi! I'm FloatChat, your AI assistant for ocean research. Ask me anything about ARGO float data!",
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
    {
      id: "m1",
      role: "assistant",
      status: "verified",
      withChart: true,
      text:
        "Here's a 12‑month surface temperature trend (Arabian Sea, ARGO floats). Hover to inspect values.",
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [typing, setTyping] = useState(false);
  const [citeOpen, setCiteOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const citationText = useMemo(
    () =>
      `FloatChat. (${new Date().getFullYear()}). Analysis of ARGO float sea surface temperature trends in the Arabian Sea [Computer software]. Ministry of Earth Sciences (MoES). Verification hash: 0xA3F9...B21E.`,
    [],
  );

  const handleSend = (text: string) => {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", text, createdAt: now, status: "sent" },
    ]);
    setTyping(true);

    setTimeout(() => {
      const replyId = crypto.randomUUID();
      setMessages((prev) => [
        ...prev,
        {
          id: replyId,
          role: "assistant",
          status: "processing",
          text: "Processing your query. Fetching ARGO data and preparing analysis…",
          createdAt: now,
        },
      ]);

      setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) => (m.id === replyId ? { ...m, status: "verified", text: "Analysis complete. Displaying sea surface temperature trend with 95% CI. Data verified ✓", withChart: true } : m)),
        );
        setTyping(false);
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 1400);
    }, 400);
  };

  return (
    <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_380px] gap-6">
      <section aria-label="Chat interface" className="flex flex-col h-[calc(100vh-10rem)] lg:h-[calc(100vh-12rem)]">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">FloatChat</h1>
            <p className="text-sm text-foreground/70">AI-powered ocean research assistant with blockchain verification</p>
          </div>
          <Badge variant="secondary" className="inline-flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> MoES Compliant
          </Badge>
        </div>

        <div className="flex-1 overflow-y-auto rounded-xl border bg-background p-4 space-y-4" role="list" aria-label="Messages">
          {messages.map((m) => (
            <MessageBubble
              key={m.id}
              role={m.role}
              timestamp={m.createdAt}
              status={m.status}
              onCite={() => setCiteOpen(true)}
              content={
                <div className="space-y-3">
                  {m.text && <p className="leading-relaxed">{m.text}</p>}
                  {m.withChart && (
                    <div className="border rounded-lg overflow-hidden">
                      <div className="bg-secondary px-3 py-2 text-xs font-medium">Sea Surface Temperature (°C)</div>
                      <div className="h-52 sm:h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={initialData} margin={{ left: 12, right: 12, top: 10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <XAxis dataKey="t" tickLine={false} axisLine={false} />
                            <YAxis domain={[20, 28]} tickLine={false} axisLine={false} />
                            <RTooltip cursor={{ stroke: "hsl(var(--accent))" }} />
                            <Line type="monotone" dataKey="temp" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 4 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}
                </div>
              }
            />
          ))}
          {typing && <TypingIndicator />}
          <div ref={chatEndRef} />
        </div>

        <div className="mt-3">
          <ChatInput onSend={handleSend} />
          <p className="mt-2 text-xs text-foreground/60">Tip: Try “Ask me about ocean temperatures, currents, salinity trends…”</p>
        </div>
      </section>

      <Sidebar />

      <Dialog open={citeOpen} onOpenChange={setCiteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Citation</DialogTitle>
          </DialogHeader>
          <div className="text-sm bg-secondary p-3 rounded">
            {citationText}
          </div>
          <div className="flex justify-end">
            <Button onClick={() => navigator.clipboard.writeText(citationText)}>Copy citation</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
