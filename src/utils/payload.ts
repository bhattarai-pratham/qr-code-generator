import { isValidEmail, isValidPhoneNumber, isValidURL } from "./validators";
import { QR_TYPES, type QRCodeType } from "../types";

export interface Payload {
  /** The string to encode, or null when there is nothing valid to encode yet. */
  data: string | null;
  /** Set only when the visitor has typed something that cannot be encoded. */
  error: string | null;
  /** Name of the field the error belongs under. */
  field: string | null;
  /** The encoded value, verbatim, when the raw input was normalised first. */
  note: string | null;
}

const empty: Payload = { data: null, error: null, field: null, note: null };

const fail = (field: string, error: string): Payload => ({ data: null, error, field, note: null });

/** Wifi's format escapes backslash, semicolon, comma, colon and quote. */
const escapeWifi = (value: string) => value.replace(/([\\;,:"])/g, "\\$1");

/* A QR code is scanned by a stranger's phone, so the schemes it may carry are an
   allowlist, not whatever parses. `javascript:` and `data:` URLs encode fine and
   are hostile on arrival; they are rejected here rather than printed. */
const SAFE_SCHEMES = ["http:", "https:", "mailto:", "tel:", "sms:"];

/** "example.com/pricing" is what people type; https:// is what they mean. */
const normaliseUrl = (raw: string) => {
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return raw;
  if (/^[^\s/]+\.[^\s/]{2,}/.test(raw)) return `https://${raw}`;
  return raw;
};

const hasSafeScheme = (url: string) => {
  try {
    return SAFE_SCHEMES.includes(new URL(url).protocol.toLowerCase());
  } catch {
    return false;
  }
};

export const isBlank = (type: QRCodeType, formData: Record<string, string>) =>
  QR_TYPES[type].fields.every(({ name }) => !(formData[name] ?? "").trim());

export const buildPayload = (
  type: QRCodeType,
  formData: Record<string, string>
): Payload => {
  const value = (name: string) => (formData[name] ?? "").trim();

  switch (type) {
    case "text": {
      const text = formData.text ?? "";
      return text.trim() ? { ...empty, data: text } : empty;
    }

    case "url": {
      const raw = value("url");
      if (!raw) return empty;
      const url = normaliseUrl(raw);
      if (!isValidURL(url)) return fail("url", "That is not a web address yet. Try example.com.");
      if (!hasSafeScheme(url))
        return fail("url", "Only web, mail, and phone addresses can be printed here.");
      return { ...empty, data: url, note: url === raw ? null : url };
    }

    case "phone": {
      const phone = value("phone");
      if (!phone) return empty;
      const compact = phone.replace(/[\s()-]/g, "");
      if (!isValidPhoneNumber(compact))
        return fail("phone", "Use digits, with the country code: +14155550123.");
      let data = `tel:${compact}`;
      const message = value("message");
      if (message) data += `?body=${encodeURIComponent(message)}`;
      return { ...empty, data, note: compact === phone ? null : compact };
    }

    case "email": {
      const email = value("email");
      if (!email) return empty;
      if (!isValidEmail(email)) return fail("email", "That address is missing an @ or a domain.");
      let data = `mailto:${email}`;
      const params = new URLSearchParams();
      if (value("subject")) params.append("subject", value("subject"));
      if (value("body")) params.append("body", value("body"));
      const query = params.toString();
      if (query) data += `?${query}`;
      return { ...empty, data };
    }

    case "wifi": {
      const ssid = value("ssid");
      const password = formData.password ?? "";
      if (!ssid) {
        return password ? fail("ssid", "The network needs a name before it can be encoded.") : empty;
      }
      const encryption = value("encryption") || "WPA";
      if (encryption !== "nopass" && !password)
        return fail("password", "A secured network needs its password to join.");
      let data = `WIFI:T:${encryption};S:${escapeWifi(ssid)};`;
      if (encryption !== "nopass") data += `P:${escapeWifi(password)};`;
      data += ";";
      return { ...empty, data };
    }
  }
};
