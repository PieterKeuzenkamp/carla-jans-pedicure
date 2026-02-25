/**
 * Cookie Banner – GDPR compliant
 * Slaat keuze op in localStorage
 */
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

const COOKIE_KEY = "carla_jans_cookie_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_KEY);
    if (!consent) {
      // Small delay so it doesn't flash immediately on load
      const t = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(COOKIE_KEY, "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] px-4 pb-4 sm:px-6"
      role="dialog"
      aria-label="Cookie-melding"
      aria-live="polite"
    >
      <div
        className="max-w-3xl mx-auto rounded-2xl shadow-2xl p-5 sm:p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
        style={{ backgroundColor: "#2C4A3E", border: "1px solid rgba(245,240,235,0.15)" }}
      >
        <div className="flex-1">
          <p
            className="text-sm leading-relaxed"
            style={{ fontFamily: "var(--font-body)", color: "rgba(245,240,235,0.9)" }}
          >
            <strong style={{ color: "#F5F0EB" }}>Cookies</strong> – Deze website gebruikt functionele cookies voor een optimale werking. Er worden geen tracking- of advertentiecookies geplaatst.{" "}
            <a
              href="/privacybeleid"
              className="underline hover:no-underline"
              style={{ color: "#C4704B" }}
            >
              Meer informatie
            </a>
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Button
            size="sm"
            onClick={accept}
            className="text-white font-semibold"
            style={{ backgroundColor: "#C4704B", border: "none" }}
          >
            Accepteren
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={decline}
            className="font-semibold"
            style={{ borderColor: "rgba(245,240,235,0.3)", color: "#F5F0EB", backgroundColor: "transparent" }}
          >
            Weigeren
          </Button>
          <button
            onClick={decline}
            className="p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Sluit cookie-melding"
          >
            <X size={16} style={{ color: "rgba(245,240,235,0.6)" }} />
          </button>
        </div>
      </div>
    </div>
  );
}
