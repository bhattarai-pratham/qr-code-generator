import { QR_TYPES, type FieldSpec, type QRCodeType } from "../types";

interface FieldPanelProps {
  type: QRCodeType;
  formData: Record<string, string>;
  onChange: (name: string, value: string) => void;
  errorField: string | null;
  error: string | null;
  note: string | null;
  noteField: string | null;
}

const wellClasses =
  "w-full border border-edge bg-well px-3 py-2.5 text-[17px] leading-[1.45] text-ink " +
  "placeholder:text-thread focus:outline-none focus:border-ink";

const FieldPanel: React.FC<FieldPanelProps> = ({
  type,
  formData,
  onChange,
  errorField,
  error,
  note,
  noteField,
}) => (
  <div className="flex max-w-[560px] flex-col gap-6">
    {QR_TYPES[type].fields.map((field: FieldSpec) => {
      const id = `${type}-${field.name}`;
      const value = formData[field.name] ?? "";
      const invalid = errorField === field.name;
      const describedBy = invalid
        ? `${id}-error`
        : noteField === field.name && note
          ? `${id}-note`
          : undefined;

      return (
        <div key={id} className="flex flex-col gap-2">
          {/* On error the label is stamped in thread red rather than recoloured:
              a stamp is what a label does when something needs saying. */}
          <label
            htmlFor={id}
            className={`print self-start text-[11px] leading-none ${
              invalid ? "bg-selvedge px-2 py-1.5 text-satin" : "text-ink"
            }`}
          >
            {field.label}
            {field.required && <span aria-hidden="true"> *</span>}
          </label>

          {field.kind === "textarea" ? (
            <textarea
              id={id}
              name={field.name}
              rows={field.name === "text" ? 5 : 3}
              value={value}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
              onChange={(event) => onChange(field.name, event.target.value)}
              className={`${wellClasses} resize-y`}
            />
          ) : field.kind === "select" ? (
            <div className="relative">
              <select
                id={id}
                name={field.name}
                value={value || field.options?.[0].value}
                onChange={(event) => onChange(field.name, event.target.value)}
                className={`${wellClasses} appearance-none pr-10`}
              >
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="pointer-events-none absolute right-3 top-1/2 h-3 w-3 -translate-y-1/2 text-ink"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
              >
                <path d="m3 6 5 5 5-5" />
              </svg>
            </div>
          ) : (
            <input
              id={id}
              name={field.name}
              type={field.kind === "password" ? "password" : field.kind}
              value={value}
              autoComplete={field.autoComplete ?? "off"}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
              onChange={(event) => onChange(field.name, event.target.value)}
              className={wellClasses}
            />
          )}

          {invalid && error && (
            <p id={`${id}-error`} className="text-[13px] leading-[1.5] text-selvedge">
              {error}
            </p>
          )}

          {/* The visitor is never silently corrected: what will be encoded is
              stated back, verbatim. */}
          {!invalid && noteField === field.name && note && (
            <p id={`${id}-note`} className="flex flex-wrap items-baseline gap-x-2 text-[13px] leading-[1.5]">
              <span className="print text-[10px] text-thread">Encodes</span>
              <span className="font-print break-all tracking-[0.02em] text-ink">{note}</span>
            </p>
          )}
        </div>
      );
    })}
  </div>
);

export default FieldPanel;
