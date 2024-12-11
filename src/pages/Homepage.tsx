import { useState } from "react";
import QRCode from "qrcode";
import {
  QRCodeTypeForm,
  QRGenerator
} from "./../components";

const Homepage = () => {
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
    <div className={`min-h-screen bg-[#0F2457] pt-60`}>
      <div className="max-w-[1300px] mx-auto ">

        
          <div className="flex flex-col md:flex-row h-full">
            {/* Left Panel */}
            <div className="w-full md:w-1/2 bg-blue-600 p-6 text-[#F5F5F5]">
              <h1 className="text-3xl font-bold mb-6">QR Code Generator</h1>
              <QRCodeTypeForm onGenerate={generateQRCode} loading={loading} />
            </div>

            {/* Right Panel */}
            <QRGenerator loading={loading} qrCodeUrl={qrCodeUrl} />
          </div>
        
      </div>
    </div>
  );
};

export default Homepage;
