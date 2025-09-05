import { cn } from "@/lib/utils";
import { BadgeCheck, CheckCheck, Copy, Link as LinkIcon, Save, Share2 } from "lucide-react";
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export type MessageStatus = "sent" | "processing" | "verified";

export interface MessageBubbleProps {
  role: "user" | "assistant";
  content: ReactNode;
  timestamp: string;
  status?: MessageStatus;
  onCite?: () => void;
}

export default function MessageBubble({ role, content, timestamp, status = "sent", onCite }: MessageBubbleProps) {
  const isUser = role === "user";

  return (
    <div className={cn("w-full flex gap-3", isUser ? "justify-end" : "justify-start")}
      role="listitem"
      aria-label={`${isUser ? "User" : "FloatChat"} message at ${timestamp}`}
    >
      <div className={cn(
        "max-w-[90%] sm:max-w-[75%] rounded-2xl px-4 py-3 shadow-sm border",
        isUser
          ? "bg-primary text-primary-foreground border-primary/30"
          : "bg-card text-card-foreground border-border"
      )}>
        <div className="prose prose-sm dark:prose-invert max-w-none">
          {content}
        </div>
        <div className={cn("mt-2 flex items-center gap-2 text-xs", isUser ? "text-primary-foreground/80" : "text-foreground/60")}> 
          <span>{timestamp}</span>
          {!isUser && status === "verified" && (
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
              <CheckCheck className="h-3.5 w-3.5" /> Data Verified
            </span>
          )}
          {!isUser && status === "processing" && (
            <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">Analyzing…</span>
          )}
          <div className="ml-auto flex items-center gap-1">
            {!isUser && (
              <TooltipProvider>
                <div className="flex items-center gap-1">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button size="icon" variant={isUser ? "secondary" : "ghost"} className="h-7 w-7" aria-label="Save analysis">
                        <Save className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Save</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button size="icon" variant={isUser ? "secondary" : "ghost"} className="h-7 w-7" aria-label="Share analysis">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Share</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button size="icon" variant={isUser ? "secondary" : "ghost"} className="h-7 w-7" aria-label="Copy link">
                        <LinkIcon className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Copy link</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button onClick={onCite} size="sm" variant={isUser ? "secondary" : "outline"} className="h-7 text-xs inline-flex items-center gap-1" aria-label="Cite this analysis">
                        <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" /> Cite this analysis
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Generate academic citation</TooltipContent>
                  </Tooltip>
                </div>
              </TooltipProvider>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
