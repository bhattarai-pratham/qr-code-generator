import { QR_TYPES, type QRCodeType } from "../types";

interface MarkPlateProps {
  dataUrl: string;
  type: QRCodeType;
  /** Sentence announced to screen readers whenever the plate changes. */
  status: string;
}

/* The plate is pure white in both themes and the code is pure black on it.
   That is not a theming oversight: a tinted or inverted code fails real
   scanners, so the mark keeps maximum contrast whatever the tag is woven in.

   On a phone the plate sits beside its caption so the sticky panel stays
   short; from 900px up it stacks with the caption beneath. */
const MarkPlate: React.FC<MarkPlateProps> = ({ dataUrl, type, status }) => (
  <div className="flex items-start gap-4 md:block">
    <div className="relative aspect-square w-[124px] shrink-0 border border-edge bg-white p-2 md:w-full">
      {dataUrl ? (
        <img
          key={dataUrl}
          src={dataUrl}
          alt="The QR code for what you typed"
          className="animate-print h-full w-full"
          style={{ imageRendering: "pixelated" }}
        />
      ) : (
        <div className="register absolute inset-2 flex items-center justify-center" aria-hidden="true">
          <span className="print text-[10px] leading-none text-mark-note">No mark yet</span>
        </div>
      )}
    </div>

    <div className="min-w-0 flex-1 md:mt-3">
      <div className="flex items-baseline justify-between gap-3 border-b border-rule pb-2">
        <span className="print text-[11px] leading-none text-ink">Mark</span>
        <span className="print text-[11px] leading-none text-thread">{QR_TYPES[type].label}</span>
      </div>
      <p className="mt-2 text-[13px] leading-[1.5] text-thread" aria-live="polite">
        {status}
      </p>
    </div>
  </div>
);

export default MarkPlate;
