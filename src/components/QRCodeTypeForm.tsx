// src/components/QRCodeTypeForm.tsx

import React, { useState } from "react";
import {
  isValidURL,
  isValidEmail,
  isValidPhoneNumber,
} from "../utils/validators";

interface QRCodeTypeFormProps {
  onGenerate: (data: string) => void;
  loading: boolean;
}

type QRCodeType = "text" | "url" | "phone" | "email" | "wifi";

const QRCodeTypeForm: React.FC<QRCodeTypeFormProps> = ({ onGenerate, loading }) => {
  const [type, setType] = useState<QRCodeType>("text");
  const [formData, setFormData] = useState<any>({});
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
          dataToEncode = `WIFI:T:${formData.encryption || "nopass"};S:${
            formData.ssid
          };`;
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full max-w-md">
      {/* QR Code Type Selection */}
      <div className="mb-4">
        <label className="block mb-2 font-bold">Select QR Code Type:</label>
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value as QRCodeType);
            setFormData({});
            setErrors("");
          }}
          className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        >
          <option value="text">Text</option>
          <option value="url">URL</option>
          <option value="phone">Phone</option>
          <option value="email">Email</option>
          <option value="wifi">Wi-Fi</option>
        </select>
      </div>

      {/* Dynamic Form Fields */}
      {type === "text" && (
        <div className="mb-4">
          <label className="block mb-2">Text:</label>
          <textarea
            name="text"
            value={formData.text || ""}
            onChange={handleInputChange}
            className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>
      )}

      {type === "url" && (
        <div className="mb-4">
          <label className="block mb-2">URL:</label>
          <input
            type="text"
            name="url"
            value={formData.url || ""}
            onChange={handleInputChange}
            placeholder="https://example.com"
            className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>
      )}

      {type === "phone" && (
        <>
          <div className="mb-4">
            <label className="block mb-2">Phone Number:</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone || ""}
              onChange={handleInputChange}
              placeholder="+1234567890"
              className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Message (Optional):</label>
            <textarea
              name="message"
              value={formData.message || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
        </>
      )}

      {type === "email" && (
        <>
          <div className="mb-4">
            <label className="block mb-2">Email Address:</label>
            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleInputChange}
              placeholder="example@example.com"
              className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Subject (Optional):</label>
            <input
              type="text"
              name="subject"
              value={formData.subject || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Message (Optional):</label>
            <textarea
              name="body"
              value={formData.body || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
        </>
      )}

      {type === "wifi" && (
        <>
          <div className="mb-4">
            <label className="block mb-2">Network Name (SSID):</label>
            <input
              type="text"
              name="ssid"
              value={formData.ssid || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password || ""}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2">Encryption:</label>
            <select
              name="encryption"
              value={formData.encryption || "nopass"}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="WEP">WEP</option>
              <option value="WPA">WPA/WPA2</option>
              <option value="nopass">None</option>
            </select>
          </div>
        </>
      )}

      {/* Error Message */}
      {errors && <p className="text-red-500 mb-4">{errors}</p>}

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={loading}
        className={`bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition w-full ${
          loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {loading ? "Generating..." : "Generate QR Code"}
      </button>
    </div>
  );
};

export default QRCodeTypeForm;
