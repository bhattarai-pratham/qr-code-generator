import React from "react";

interface QRCodeTypeSelectorProps {
  type: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const QRCodeTypeSelector: React.FC<QRCodeTypeSelectorProps> = ({ type, onChange }) => (
  <div className="mb-4">
    <label className="block mb-2 font-bold">Select QR Code Type:</label>
    <select
      value={type}
      onChange={onChange}
      className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
    >
      <option value="text">Text</option>
      <option value="url">URL</option>
      <option value="phone">Phone</option>
      <option value="email">Email</option>
      <option value="wifi">Wi-Fi</option>
    </select>
  </div>
);

export default QRCodeTypeSelector;
