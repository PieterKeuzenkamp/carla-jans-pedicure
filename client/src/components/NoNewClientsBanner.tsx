/**
 * Banner "Geen nieuwe klanten"
 * Toont een melding als de setting "accepting_new_clients" op "false" staat
 */
import { trpc } from "@/lib/trpc";
import { X, Info } from "lucide-react";
import { useState } from "react";

export default function NoNewClientsBanner() {
  const [dismissed, setDismissed] = useState(false);
  const { data: accepting } = trpc.settings.get.useQuery({ key: "accepting_new_clients" });

  // Show banner when explicitly set to "false"
  if (accepting !== "false" || dismissed) return null;

  return (
    <div
      className="relative z-40 w-full px-4 py-3 flex items-center justify-center gap-3 text-sm"
      style={{ backgroundColor: "#C4704B" }}
      role="alert"
      aria-live="polite"
    >
      <Info size={16} className="shrink-0 text-white" />
      <p style={{ fontFamily: "var(--font-body)", color: "#fff" }}>
        <strong>Let op:</strong> Ik neem momenteel geen nieuwe klanten aan. Bel voor meer informatie:{" "}
        <a href="tel:023-7502740" className="underline font-semibold hover:no-underline">
          023-7502740
        </a>
      </p>
      <button
        onClick={() => setDismissed(true)}
        className="ml-2 p-1 rounded-full hover:bg-white/20 transition-colors shrink-0"
        aria-label="Sluit melding"
      >
        <X size={14} className="text-white" />
      </button>
    </div>
  );
}
