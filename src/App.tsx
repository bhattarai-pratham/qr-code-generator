// src/App.tsx

import React, { useState } from "react";
import QRCode from "qrcode";
import { useDarkMode } from "./hooks/useDarkMode";
import {
  DarkModeToggle,
  QRCodeTypeForm,
  LoadingSpinner,
  QRCodeDisplay,
} from "./components";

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
    <div className={`min-h-screen bg-gray-100 dark:bg-gray-900`}>
      <DarkModeToggle isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <div className="max-w-[1240px] mx-auto">
        <div className="flex flex-col md:flex-row h-full pt-[200px]">
          {/* Left Panel */}
          <div className="w-full md:w-1/2 bg-blue-600 p-6 text-white rounded-[15px] rounded-br-none rounded-tr-none">
            <h1 className="text-3xl font-bold mb-6">QR Code Generator</h1>
            <QRCodeTypeForm onGenerate={generateQRCode} loading={loading} />
          </div>

          {/* Right Panel */}
          <div className="w-full md:w-1/2 bg-gray-800 p-6 flex items-center justify-center rounded-[15px] rounded-bl-none rounded-tl-none">
            {loading && <LoadingSpinner />}
            {!loading && qrCodeUrl ? (
              <QRCodeDisplay qrCodeUrl={qrCodeUrl} />
            ) : (
              <div className="text-center">
                <p className="text-white text-xl">Generated QR Code Here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
