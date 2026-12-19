"use client";

import { useState, type ReactNode } from "react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

/**
 * Inline explainer for MDX: hover (desktop), focus (keyboard) or tap (touch) the text to show a popup.
 *
 * Usage in MDX:
 *   <Explain tip="Copy-on-write filesystem">btrfs</Explain>
 *   <Explain title="Nix" tip={<>A purely functional <strong>package manager</strong>.</>}>Nix</Explain>
 */
export function Explain({ tip, title, children }: { tip: ReactNode; title?: string; children: ReactNode }) {
    const [open, setOpen] = useState(false);

    return (
        <HoverCard open={open} onOpenChange={setOpen} openDelay={150} closeDelay={100}>
            <HoverCardTrigger asChild>
                <span
                    tabIndex={0}
                    role="button"
                    aria-expanded={open}
                    onClick={() => setOpen((o) => !o)}
                    className="cursor-help text-foreground/90 underline decoration-foreground/40 decoration-dotted underline-offset-4 outline-none transition-colors hover:text-foreground hover:decoration-foreground/70 focus-visible:decoration-foreground"
                >
                    {children}
                </span>
            </HoverCardTrigger>
            {/* Mirrors NierWindow: muted header bar with bullet, flat border, no shadow */}
            <HoverCardContent side="top" className="w-72 border-border/30 p-0 shadow-none">
                {title && (
                    <div className="flex items-center gap-2.5 border-b border-border/30 bg-accent/40 px-3 py-1.5">
                        <span
                            className="nier-bullet nier-bullet-active inline-block h-2 w-2 border border-foreground/30 bg-foreground/20"
                            aria-hidden="true"
                        />
                        <span className="font-sans text-xs font-light uppercase tracking-[0.2em] text-foreground/60">{title}</span>
                    </div>
                )}
                <div className="px-3 py-2.5 font-sans text-[13px] leading-relaxed text-foreground/85">{tip}</div>
            </HoverCardContent>
        </HoverCard>
    );
}
