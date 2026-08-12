export type QRCodeType = "text" | "url" | "phone" | "email" | "wifi";

export type FieldKind = "text" | "textarea" | "password" | "select" | "tel" | "email" | "url";

export interface FieldSpec {
  name: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  options?: { value: string; label: string }[];
  autoComplete?: string;
}

export interface TypeSpec {
  label: string;
  fields: FieldSpec[];
}

/* Adding a QR type means touching this map and the switch in utils/payload.ts. */
export const QR_TYPES: Record<QRCodeType, TypeSpec> = {
  text: {
    label: "Text",
    fields: [{ name: "text", label: "Text", kind: "textarea", required: true }],
  },
  url: {
    label: "URL",
    fields: [{ name: "url", label: "Address", kind: "url", required: true, autoComplete: "url" }],
  },
  phone: {
    label: "Phone",
    fields: [
      { name: "phone", label: "Number", kind: "tel", required: true, autoComplete: "tel" },
      { name: "message", label: "Message (optional)", kind: "textarea" },
    ],
  },
  email: {
    label: "Email",
    fields: [
      { name: "email", label: "Address", kind: "email", required: true, autoComplete: "email" },
      { name: "subject", label: "Subject (optional)", kind: "text" },
      { name: "body", label: "Body (optional)", kind: "textarea" },
    ],
  },
  wifi: {
    label: "Wifi",
    fields: [
      { name: "ssid", label: "Network name", kind: "text", required: true },
      {
        name: "encryption",
        label: "Security",
        kind: "select",
        options: [
          { value: "WPA", label: "WPA / WPA2" },
          { value: "WEP", label: "WEP" },
          { value: "nopass", label: "None" },
        ],
      },
      { name: "password", label: "Password", kind: "password" },
    ],
  },
};

export const QR_TYPE_ORDER: QRCodeType[] = ["text", "url", "phone", "email", "wifi"];
