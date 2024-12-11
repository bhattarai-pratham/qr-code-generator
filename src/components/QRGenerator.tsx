import React from 'react';
import LoadingSpinner from './LoadingSpinner';
import QRCodeDisplay from './QRCodeDisplay';

interface QRGeneratorProps {
  loading: boolean;
  qrCodeUrl?: string;
}

const QRGenerator: React.FC<QRGeneratorProps> = ({ loading, qrCodeUrl }) => {
  return (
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
  );
};

export default QRGenerator;
