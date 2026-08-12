import { useId, useState } from "react";
import QRCode from "qrcode";
import type { QRCodeType } from "../types";

export type Format = "png" | "svg";

const SIZES = [256, 512, 1024];

interface OutputControlsProps {
  data: string;
  type: QRCodeType;
}

const segment = (selected: boolean) =>
  `print px-3 py-2 text-[11px] leading-none transition-colors duration-100 ${
    selected ? "bg-ink text-satin" : "text-ink hover:bg-ink/[0.06]"
  }`;

const OutputControls: React.FC<OutputControlsProps> = ({ data, type }) => {
  const [size, setSize] = useState(512);
  const [format, setFormat] = useState<Format>("png");
  const [failed, setFailed] = useState(false);
  // Two instances are mounted (one per breakpoint), so the label ids must be unique.
  const sizeId = useId();
  const formatId = useId();

  const download = async () => {
    try {
      const href =
        format === "svg"
          ? URL.createObjectURL(
              new Blob(
                [await QRCode.toString(data, { type: "svg", margin: 4, width: size })],
                { type: "image/svg+xml" }
              )
            )
          : await QRCode.toDataURL(data, { margin: 4, width: size });

      const anchor = document.createElement("a");
      anchor.href = href;
      anchor.download = `qr-${type}-${size}.${format}`;
      anchor.click();
      if (format === "svg") URL.revokeObjectURL(href);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-x-6 gap-y-4">
        <div className="flex flex-col gap-2">
          <span id={sizeId} className="print text-[10px] leading-none text-thread">
            Size
          </span>
          <div role="group" aria-labelledby={sizeId} className="flex border border-edge">
            {SIZES.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={size === value}
                onClick={() => setSize(value)}
                className={segment(size === value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span id={formatId} className="print text-[10px] leading-none text-thread">
            Format
          </span>
          <div role="group" aria-labelledby={formatId} className="flex border border-edge">
            {(["png", "svg"] as Format[]).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={format === value}
                onClick={() => setFormat(value)}
                className={segment(format === value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={download}
        className="print w-full bg-ink px-4 py-4 text-[11px] leading-none text-satin transition-opacity duration-100 hover:opacity-85"
      >
        Download — {format.toUpperCase()} {size} px
      </button>

      {failed && (
        <p className="text-[13px] leading-[1.5] text-selvedge">
          The file could not be written. Try a smaller size.
        </p>
      )}
    </div>
  );
};

export default OutputControls;
