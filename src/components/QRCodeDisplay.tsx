// src/components/QRCodeDisplay.tsx

import React from "react";

interface QRCodeDisplayProps {
  qrCodeUrl: string;
}

const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ qrCodeUrl }) => (
  <div className="mt-6 flex flex-col items-center">
    <img src={qrCodeUrl} alt="Generated QR Code" />
    <a
      href={qrCodeUrl}
      download="qrcode.png"
      className="mt-4 text-blue-500 dark:text-blue-400 underline"
    >
      Download QR Code
    </a>
  </div>
);

export default QRCodeDisplay;
