import React from "react";

interface UrlFormProps {
  formData: { url?: string };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const UrlForm: React.FC<UrlFormProps> = ({ formData, onChange }) => (
  <div className="mb-4">
    <label className="block mb-2">URL:</label>
    <input
      type="text"
      name="url"
      value={formData.url || ""}
      onChange={onChange}
      placeholder="https://example.com"
      className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
    />
  </div>
);

export default UrlForm;
