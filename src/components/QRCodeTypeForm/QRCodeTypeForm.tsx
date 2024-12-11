import React, { useState } from "react";
import {
  isValidURL,
  isValidEmail,
  isValidPhoneNumber,
} from "../../utils/validators";
import QRCodeTypeSelector from "./QRCodeTypeSelector";
import TextForm from "./forms/TextForm";
import UrlForm from "./forms/UrlForm";
import PhoneForm from "./forms/PhoneForm";
import EmailForm from "./forms/EmailForm";
import WifiForm from "./forms/WifiForm";

interface QRCodeTypeFormProps {
  onGenerate: (data: string) => void;
  loading: boolean;
}

type QRCodeType = "text" | "url" | "phone" | "email" | "wifi";

const QRCodeTypeForm: React.FC<QRCodeTypeFormProps> = ({
  onGenerate,
  loading,
}) => {
  const [type, setType] = useState<QRCodeType>("text");
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<string>("");

  const handleGenerate = () => {
    let dataToEncode = "";
    let error = "";

    switch (type) {
      case "text":
        if (!formData.text) {
          error = "Please enter some text.";
        } else {
          dataToEncode = formData.text;
        }
        break;

      case "url":
        if (!formData.url || !isValidURL(formData.url)) {
          error = "Please enter a valid URL.";
        } else {
          dataToEncode = formData.url;
        }
        break;

      case "phone":
        if (!formData.phone || !isValidPhoneNumber(formData.phone)) {
          error = "Please enter a valid phone number.";
        } else {
          dataToEncode = `tel:${formData.phone}`;
          if (formData.message) {
            dataToEncode += `?body=${encodeURIComponent(formData.message)}`;
          }
        }
        break;

      case "email":
        if (!formData.email || !isValidEmail(formData.email)) {
          error = "Please enter a valid email address.";
        } else {
          dataToEncode = `mailto:${formData.email}`;
          const params = new URLSearchParams();
          if (formData.subject) params.append("subject", formData.subject);
          if (formData.body) params.append("body", formData.body);
          const paramString = params.toString();
          if (paramString) dataToEncode += `?${paramString}`;
        }
        break;

      case "wifi":
        if (!formData.ssid) {
          error = "Please enter the network name (SSID).";
        } else {
          dataToEncode = `WIFI:T:${formData.encryption || "nopass"};S:${formData.ssid};`;
          if (formData.password) {
            dataToEncode += `P:${formData.password};`;
          }
          dataToEncode += ";";
        }
        break;

      default:
        error = "Invalid QR code type.";
    }

    if (error) {
      setErrors(error);
    } else {
      setErrors("");
      onGenerate(dataToEncode);
    }

  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTypeChange = (selectedType: string) => {
    setType(selectedType as QRCodeType);
    setFormData({});
    setErrors("");
  };

  return (
    <div className="w-full max-w-md">
      <QRCodeTypeSelector type={type} onChange={handleTypeChange} />

      {/* Dynamic Form Fields */}
      {type === "text" && (
        <TextForm formData={formData} onChange={handleInputChange} />
      )}

      {type === "url" && (
        <UrlForm formData={formData} onChange={handleInputChange} />
      )}

      {type === "phone" && (
        <PhoneForm formData={formData} onChange={handleInputChange} />
      )}

      {type === "email" && (
        <EmailForm formData={formData} onChange={handleInputChange} />
      )}

      {type === "wifi" && (
        <WifiForm formData={formData} onChange={handleInputChange} />
      )}

      {/* Error Message */}
      {errors && <p className="text-red-500 mb-4">{errors}</p>}

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={loading}
        className={`bg-blue-800 text-[#F5F5F5] py-2 px-4 rounded hover:bg-blue-400 transition w-full ${
          loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {loading ? "Generating..." : "Generate QR Code"}
      </button>
    </div>
  );
};

export default QRCodeTypeForm;
