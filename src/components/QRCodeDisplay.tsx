// src/components/QRCodeDisplay.tsx

import React from "react";

interface QRCodeDisplayProps {
  qrCodeUrl: string;
}

const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ qrCodeUrl }) => (
  <div className="flex flex-col items-center">
    <img src={qrCodeUrl} alt="Generated QR Code" className="mb-4" />
    <a
      href={qrCodeUrl}
      download="qrcode.png"
      className="bg-blue-600 text-[#F5F5F5] py-2 px-4 rounded hover:bg-blue-700"
    >
      Download QR Code
    </a>
  </div>
);

export default QRCodeDisplay;
