// src/App.tsx

import React, { useState } from "react";
import QRCode from "qrcode";
import { useDarkMode } from "./hooks/useDarkMode";
import DarkModeToggle from "./components/DarkModeToggle";
import QRCodeTypeForm from "./components/QRCodeTypeForm";
import LoadingSpinner from "./components/LoadingSpinner";
import QRCodeDisplay from "./components/QRCodeDisplay";

const App: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const generateQRCode = async (data: string) => {
    setLoading(true);
    try {
      const url = await QRCode.toDataURL(data);
      setQrCodeUrl(url);
    } catch (error) {
      console.error("Error generating QR code", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white p-4`}
    >
      <DarkModeToggle isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <h1 className="text-3xl font-bold mb-6">QR Code Generator</h1>
      <QRCodeTypeForm onGenerate={generateQRCode} loading={loading} />
      {loading && <LoadingSpinner />}
      {!loading && qrCodeUrl && <QRCodeDisplay qrCodeUrl={qrCodeUrl} />}
    </div>
  );
};

export default App;
