import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mic, Send } from "lucide-react";

interface ChatInputProps {
  onSend: (text: string) => void;
}

export default function ChatInput({ onSend }: ChatInputProps) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    const text = value.trim();
    if (!text) return;
    onSend(text);
    setValue("");
  };

  return (
    <div className="flex items-center gap-2 p-2 border rounded-xl bg-background">
      <button
        type="button"
        aria-label="Voice input"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-secondary text-foreground/80 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        <Mic className="h-5 w-5" />
      </button>
      <Input
        aria-label="Ask about ocean data"
        placeholder="Ask about ocean data…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
          }
        }}
        className="flex-1 h-12"
      />
      <Button onClick={handleSend} aria-label="Send message" className="h-12 px-4">
        <Send className="h-4 w-4 mr-2" /> Send
      </Button>
    </div>
  );
}
