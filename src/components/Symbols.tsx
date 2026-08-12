import type { QRCodeType } from "../types";

/* Care-symbol grammar: one 28px square, one stroke weight, no fills, no
   flourishes. Drawn here rather than pulled from an icon set so the five
   read as one stamped family. */
const base = {
  viewBox: "0 0 28 28",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
  "aria-hidden": true,
};

const glyphs: Record<QRCodeType, React.ReactNode> = {
  text: (
    <>
      <rect x="5.75" y="4.75" width="16.5" height="18.5" />
      <path d="M9 10h10" />
      <path d="M9 14h10" />
      <path d="M9 18h6" />
    </>
  ),
  url: (
    <>
      <circle cx="14" cy="14" r="8.25" />
      <path d="M5.75 14h16.5" />
      <path d="M14 5.75c2.4 2.4 3.6 5.15 3.6 8.25S16.4 19.85 14 22.25c-2.4-2.4-3.6-5.15-3.6-8.25S11.6 8.15 14 5.75Z" />
    </>
  ),
  phone: (
    <>
      <path d="M9.5 5.75h-2a1.75 1.75 0 0 0-1.75 1.75C5.75 15.4 12.6 22.25 20.5 22.25a1.75 1.75 0 0 0 1.75-1.75v-2l-4.25-1.5-2 2.25a13.5 13.5 0 0 1-5-5l2.25-2Z" />
    </>
  ),
  email: (
    <>
      <rect x="5.75" y="7.75" width="16.5" height="12.5" />
      <path d="m5.75 7.75 8.25 6.5 8.25-6.5" />
    </>
  ),
  wifi: (
    <>
      <path d="M4.5 11.5a13.5 13.5 0 0 1 19 0" />
      <path d="M8 15a8.5 8.5 0 0 1 12 0" />
      <path d="M11.4 18.5a3.7 3.7 0 0 1 5.2 0" />
      <path d="M14 21.75h.01" strokeWidth="2.25" />
    </>
  ),
};

interface SymbolProps {
  type: QRCodeType;
  className?: string;
}

const Symbol: React.FC<SymbolProps> = ({ type, className }) => (
  <svg {...base} className={className}>
    {glyphs[type]}
  </svg>
);

export default Symbol;
