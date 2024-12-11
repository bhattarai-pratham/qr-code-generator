// src/components/QRCodeTypeForm/QRCodeTypeSelector.tsx

import React from "react";

interface QRCodeTypeSelectorProps {
  type: string;
  onChange: (type: string) => void;
}

const types = ["text", "url", "phone", "email", "wifi"];

const QRCodeTypeSelector: React.FC<QRCodeTypeSelectorProps> = ({
  type,
  onChange,
}) => (
  <div className="flex space-x-2 mb-6">
    {types.map((t) => (
      <button
        key={t}
        onClick={() => onChange(t)}
        className={`flex-1 py-2 px-4 rounded ${
          type === t
            ? "bg-blue-700 text-[#F5F5F5]"
            : "bg-blue-500 text-[#F5F5F5] hover:bg-blue-700"
        }`}
      >
        {t.toUpperCase()}
      </button>
    ))}
  </div>
);

export default QRCodeTypeSelector;
