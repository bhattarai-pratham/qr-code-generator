import { useEffect, useState } from "react";
import QRCode from "qrcode";
import {
  FieldPanel,
  MarkPlate,
  OutputControls,
  TagHead,
  TypeStamps,
} from "../components";
import { QR_TYPES, type QRCodeType } from "../types";
import { buildPayload, isBlank, type Payload } from "../utils/payload";

const EMPTY: Payload = { data: null, error: null, field: null, note: null };
const IDLE = "Waiting for input — the plate is blank.";

/** What the last settled keystroke produced. Held across edits so the plate never flickers. */
interface Result {
  payload: Payload;
  url: string;
}

const Homepage = () => {
  const [type, setType] = useState<QRCodeType>("text");
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);

  const settled = result?.payload ?? EMPTY;
  const dataUrl = result?.url ?? "";
  const status = !result
    ? IDLE
    : settled.error
      ? "Not printed — see the note under the field."
      : "Printed. The mark matches what you typed.";

  // The label is always live: every keystroke settles into a mark 250ms later.
  useEffect(() => {
    if (isBlank(type, formData)) return;

    const timer = setTimeout(async () => {
      const payload = buildPayload(type, formData);

      if (!payload.data) {
        setResult({ payload, url: "" });
        return;
      }

      try {
        const url = await QRCode.toDataURL(payload.data, { margin: 4, width: 720 });
        setResult({ payload, url });
      } catch {
        setResult({
          payload: {
            ...payload,
            data: null,
            error:
              "That is more than one code can hold. Shorten it and the plate will print again.",
            field: QR_TYPES[type].fields[0].name,
          },
          url: "",
        });
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [type, formData]);

  const handleTypeChange = (next: QRCodeType) => {
    setType(next);
    setFormData({});
    setResult(null);
  };

  const handleFieldChange = (name: string, value: string) => {
    const next = { ...formData, [name]: value };
    setFormData(next);
    // Emptying the last field clears the plate at once, with no debounce to wait out.
    if (isBlank(type, next)) setResult(null);
  };

  const privacyLine =
    type === "wifi"
      ? "Your network password stays in this tab. It is encoded here in the browser — there is no server behind this page to send it to."
      : "Nothing you type leaves this browser. The mark is drawn on this page, and no part of it is sent anywhere.";

  return (
    <div className="min-h-screen bg-ground md:px-8 md:py-10">
      {/* The tag: one cut sheet, stitched down both selvedges. */}
      <div className="relative mx-auto flex w-full max-w-[1040px] flex-col border-y border-edge bg-satin md:min-h-[calc(100vh-5rem)] md:border">
        <span aria-hidden="true" className="seam absolute inset-x-2 top-2 z-20 h-[2px] md:inset-x-4 md:top-4" />
        <span aria-hidden="true" className="stitch absolute inset-y-0 left-2 z-20 w-[2px] md:left-4" />
        <span aria-hidden="true" className="stitch absolute inset-y-0 right-2 z-20 w-[2px] md:right-4" />

        <TagHead />
        <TypeStamps type={type} onChange={handleTypeChange} />

        <main className="flex flex-1 flex-col md:grid md:grid-cols-[minmax(0,1fr)_320px]">
          {/* The mark panel sits above the fields on a phone, and stays put while typing. */}
          <aside className="sticky top-0 z-10 order-first border-b border-rule bg-satin px-6 py-6 md:static md:order-last md:border-b-0 md:border-l md:px-8 md:py-7">
            <MarkPlate dataUrl={dataUrl} type={type} status={status} />
            {settled.data && (
              <div className="mt-7 hidden md:block">
                <OutputControls data={settled.data} type={type} />
              </div>
            )}
          </aside>

          <section className="flex min-w-0 flex-col gap-7 px-6 py-7 md:px-10">
            <FieldPanel
              type={type}
              formData={formData}
              onChange={handleFieldChange}
              errorField={settled.error ? settled.field : null}
              error={settled.error}
              note={settled.note}
              noteField={settled.note ? (settled.field ?? QR_TYPES[type].fields[0].name) : null}
            />


            {settled.data && (
              <div className="max-w-[420px] md:hidden">
                <OutputControls data={settled.data} type={type} />
              </div>
            )}
          </section>
        </main>

        <footer className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-rule px-6 py-6 md:px-10">
          <p className="max-w-[62ch] text-[13px] leading-[1.55] text-thread">{privacyLine}</p>
          <p className="print shrink-0 text-[10px] leading-none text-thread">
            Client-side · No account · No tracking
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Homepage;
