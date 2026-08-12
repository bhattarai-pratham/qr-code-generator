import { useRef } from "react";
import { QR_TYPES, QR_TYPE_ORDER, type QRCodeType } from "../types";
import Symbol from "./Symbols";

interface TypeStampsProps {
  type: QRCodeType;
  onChange: (type: QRCodeType) => void;
}

const TypeStamps: React.FC<TypeStampsProps> = ({ type, onChange }) => {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const select = (next: QRCodeType) => {
    onChange(next);
    refs.current[next]?.focus();
  };

  const move = (delta: number) => {
    const index = QR_TYPE_ORDER.indexOf(type);
    select(QR_TYPE_ORDER[(index + delta + QR_TYPE_ORDER.length) % QR_TYPE_ORDER.length]);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        move(1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        move(-1);
        break;
      case "Home":
        event.preventDefault();
        select(QR_TYPE_ORDER[0]);
        break;
      case "End":
        event.preventDefault();
        select(QR_TYPE_ORDER[QR_TYPE_ORDER.length - 1]);
        break;
    }
  };

  return (
    <div className="border-b border-rule px-6 py-6 md:px-10 md:py-7">
      <div
        role="radiogroup"
        aria-label="What the code carries"
        onKeyDown={handleKeyDown}
        className="grid grid-cols-5 gap-2 sm:gap-3"
      >
        {QR_TYPE_ORDER.map((value) => {
          const selected = value === type;
          return (
            <button
              key={value}
              ref={(node) => {
                refs.current[value] = node;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(value)}
              className={`flex flex-col items-center gap-2 border px-1 py-3 transition-colors duration-100 sm:gap-2.5 ${
                selected
                  ? "border-ink bg-ink text-satin"
                  : "border-edge text-ink hover:bg-ink/[0.06]"
              }`}
            >
              <Symbol type={value} className="h-6 w-6 sm:h-7 sm:w-7" />
              <span className="print text-[10px] leading-none sm:text-[11px]">
                {QR_TYPES[value].label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TypeStamps;
