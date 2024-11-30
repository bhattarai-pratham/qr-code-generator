import { useState } from "react";
import QRCode from "qrcode";
import { useDarkMode } from "./../hooks/useDarkMode";
import {
  DarkModeToggle,
  QRCodeTypeForm,
  LoadingSpinner,
  QRCodeDisplay,
} from "./../components";

const Homepage = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [isAdvancedView, setIsAdvancedView] = useState(false); // New state for view toggle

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

  const toggleView = () => {
    setIsAdvancedView(!isAdvancedView);
  };

  return (
    <div className={`min-h-screen bg-gray-100 dark:bg-gray-900`}>
      <div className="max-w-[1300px] mx-auto">
        <div className="flex justify-between pb-[100px]">
          <DarkModeToggle
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
          />

          {/* View Toggle Button */}
          <button
            onClick={toggleView}
            className=" bg-gray-800 text-white py-2 px-4 rounded hover:bg-gray-700 transition z-10"
          >
            {isAdvancedView ? "Normal View" : "Advanced View"}
          </button>
        </div>

        {isAdvancedView ? (
          // Advanced View Placeholder
          <div className="flex items-center justify-center">
            <h1 className="text-4xl text-gray-800 dark:text-white">
              Advanced View Placeholder
            </h1>
          </div>
        ) : (
          // Normal View (existing layout)
          <div className="flex flex-col md:flex-row h-full">
            {/* Left Panel */}
            <div className="w-full md:w-1/2 bg-blue-600 p-6 text-white">
              <h1 className="text-3xl font-bold mb-6">QR Code Generator</h1>
              <QRCodeTypeForm onGenerate={generateQRCode} loading={loading} />
            </div>

            {/* Right Panel */}
            <div className="w-full md:w-1/2 bg-gray-800 p-6 flex items-center justify-center">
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
        )}
      </div>
    </div>
  );
};

export default Homepage;
