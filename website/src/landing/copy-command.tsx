
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="inline-flex max-w-full min-w-0 items-center gap-3 rounded-[10px] bg-white py-1.5 pl-3 pr-1.5 font-mono text-sm shadow-control">
      <span className="text-zinc-400">❯</span>
      <span className="min-w-0 overflow-x-auto whitespace-nowrap text-zinc-800 [scrollbar-width:none]">{command}</span>
      <button
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy command"}
        className="relative grid size-7 shrink-0 place-items-center before:absolute before:-inset-1.5 rounded-[4px] text-zinc-400 transition-[color,background-color,scale] duration-150 ease-out hover:bg-zinc-100 hover:text-zinc-900 active:scale-[0.96]"
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={copied ? "y" : "n"}
            initial={{ opacity: 0, scale: 0.8, filter: "blur(2px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.8, filter: "blur(2px)" }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {copied ? (
                <path d="M3.5 8.5l3 3 6-7" />
              ) : (
                <>
                  <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
                  <path d="M10.5 3.5v-.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5" />
                </>
              )}
            </svg>
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
