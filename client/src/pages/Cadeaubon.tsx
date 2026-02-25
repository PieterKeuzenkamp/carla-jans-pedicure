/**
 * Cadeaubon pagina – afdrukbare bon voor Carla Jans Pedicure
 * Design: "Aards Wellness" – Organic Warmth
 * Colors: Terracotta (#C4704B), Cream (#F5F0EB), Forest Green (#2C4A3E), Blush (#E8D5CC)
 */

import { useRef } from "react";
import { ArrowLeft, Printer } from "lucide-react";

const CADEAUBON_BG = "https://private-us-east-1.manuscdn.com/sessionFile/mkpJFabzauv0Yhy8LTQZgX/sandbox/RaRQ8UxdtfH5a2q2ZBAQ4p-img-2_1771981220000_na1fn_Y2FkZWF1Ym9uLWJn.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbWtwSkZhYnphdXYwWWh5OExUUVpnWC9zYW5kYm94L1JhUlE4VXhkdGZINWEycTJaQkFRNHAtaW1nLTJfMTc3MTk4MTIyMDAwMF9uYTFmbl9ZMkZrWldGMVltOXVMV0puLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=P18vPqHwmHlnrNkTZjNEuaVeoYHWRbVgu6fh8oV9480sUX076xXzfdQT7wncgn2stXxWqYrRJUXcPM19o9f1Dk1J8FlrrP4zFIymJjQi3ijta6AjiHdGOcuV~m9Ps0AF3~eIkQBegXFJqjo6yNe5H1Fp22edvV00Gjz4qcNDHLNkijkWNqmHtIGKE0m5v~QfYLhvlD2SkRe0zzb7nueLXN2~cXcM6TYwGRbLHW~~nKoayk6EhomZXlbK~Cr6hAkq6PhFAW9pctUgtC815cQHZJ0t0BXNSed1vgbaPDfP2PSAf7Q-L7MLde~vg8fAe7WxHdz3oKToSCkaTz5JIzoSFA__";

export default function Cadeaubon() {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5F0EB" }}>
      {/* Header - hidden when printing */}
      <div className="print:hidden py-8">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
              style={{ fontFamily: "var(--font-body)", color: "#2C4A3E" }}
            >
              <ArrowLeft size={18} />
              Terug naar website
            </a>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.03]"
              style={{ backgroundColor: "#C4704B", color: "#fff", fontFamily: "var(--font-body)" }}
            >
              <Printer size={16} />
              Bon Afdrukken
            </button>
          </div>

          <div className="text-center mb-8">
            <h1
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
            >
              Cadeaubon
            </h1>
            <p
              className="text-base max-w-xl mx-auto"
              style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
            >
              Druk de onderstaande bon af en vul de gegevens in. Neem contact op met Carla om de waarde te bepalen.
            </p>
          </div>
        </div>
      </div>

      {/* Printable voucher */}
      <div className="container pb-16 print:p-0">
        <div
          ref={printRef}
          className="max-w-[800px] mx-auto print:max-w-full print:mx-0"
        >
          {/* The actual voucher card */}
          <div
            className="relative overflow-hidden rounded-2xl print:rounded-none shadow-2xl print:shadow-none"
            style={{ aspectRatio: "1.6/1", minHeight: "500px" }}
          >
            {/* Background image */}
            <img
              src={CADEAUBON_BG}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              aria-hidden="true"
            />

            {/* Content overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-between p-10 sm:p-14">
              {/* Top: Practice name */}
              <div className="text-center">
                <p
                  className="text-xs sm:text-sm tracking-[0.3em] uppercase mb-1"
                  style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}
                >
                  Pedicurepraktijk
                </p>
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl font-bold"
                  style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
                >
                  Carla Jans
                </h2>
                <p
                  className="text-xs sm:text-sm tracking-[0.2em] uppercase mt-1"
                  style={{ fontFamily: "var(--font-body)", color: "#C4704B" }}
                >
                  Medisch Pedicure – Velserbroek
                </p>
              </div>

              {/* Center: Cadeaubon title + value */}
              <div className="text-center">
                <div
                  className="w-16 h-[1px] mx-auto mb-4"
                  style={{ backgroundColor: "#C4704B" }}
                />
                <p
                  className="text-2xl sm:text-3xl font-bold mb-3"
                  style={{ fontFamily: "var(--font-display)", color: "#2C4A3E" }}
                >
                  Cadeaubon
                </p>
                {/* Writable value field */}
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span
                    className="text-sm"
                    style={{ fontFamily: "var(--font-body)", color: "#5A4A3A" }}
                  >
                    Waarde:
                  </span>
                  <div
                    className="border-b-2 w-32 sm:w-40 h-7"
                    style={{ borderColor: "#C4704B" }}
                  />
                </div>
                <div
                  className="w-16 h-[1px] mx-auto mt-4"
                  style={{ backgroundColor: "#C4704B" }}
                />
              </div>

              {/* Bottom: Fields + contact */}
              <div className="w-full max-w-md">
                {/* Writable fields */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-3 mb-4">
                  <div>
                    <p className="text-xs mb-1" style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}>
                      Voor:
                    </p>
                    <div className="border-b w-full h-5" style={{ borderColor: "rgba(139,115,85,0.4)" }} />
                  </div>
                  <div>
                    <p className="text-xs mb-1" style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}>
                      Van:
                    </p>
                    <div className="border-b w-full h-5" style={{ borderColor: "rgba(139,115,85,0.4)" }} />
                  </div>
                  <div>
                    <p className="text-xs mb-1" style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}>
                      Datum:
                    </p>
                    <div className="border-b w-full h-5" style={{ borderColor: "rgba(139,115,85,0.4)" }} />
                  </div>
                  <div>
                    <p className="text-xs mb-1" style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}>
                      Geldig tot:
                    </p>
                    <div className="border-b w-full h-5" style={{ borderColor: "rgba(139,115,85,0.4)" }} />
                  </div>
                </div>

                {/* Contact info */}
                <div className="text-center pt-2" style={{ borderTop: "1px solid rgba(139,115,85,0.2)" }}>
                  <p
                    className="text-xs"
                    style={{ fontFamily: "var(--font-body)", color: "#8B7355" }}
                  >
                    J. Paxtonstraat 77, 1992 BN Velserbroek &nbsp;|&nbsp; Tel: 023-7502740 &nbsp;|&nbsp; Mob: 06-53708674
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          body { margin: 0; padding: 0; }
          .print\\:hidden { display: none !important; }
          .print\\:p-0 { padding: 0 !important; }
          .print\\:max-w-full { max-width: 100% !important; }
          .print\\:mx-0 { margin-left: 0 !important; margin-right: 0 !important; }
          .print\\:rounded-none { border-radius: 0 !important; }
          .print\\:shadow-none { box-shadow: none !important; }
          @page {
            size: landscape;
            margin: 1cm;
          }
        }
      `}</style>
    </div>
  );
}
