export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 text-sm text-foreground/60">
      <span className="relative inline-flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-30"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
      </span>
      AI is analyzing ocean data…
    </div>
  );
}
