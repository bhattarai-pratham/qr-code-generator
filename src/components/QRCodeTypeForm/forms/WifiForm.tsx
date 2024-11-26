import React from "react";

interface WifiFormProps {
  formData: { ssid?: string; password?: string; encryption?: string };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const WifiForm: React.FC<WifiFormProps> = ({ formData, onChange }) => (
  <>
    <div className="mb-4">
      <label className="block mb-2">Network Name (SSID):</label>
      <input
        type="text"
        name="ssid"
        value={formData.ssid || ""}
        onChange={onChange}
        className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />
    </div>
    <div className="mb-4">
      <label className="block mb-2">Password:</label>
      <input
        type="password"
        name="password"
        value={formData.password || ""}
        onChange={onChange}
        className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />
    </div>
    <div className="mb-4">
      <label className="block mb-2">Encryption:</label>
      <select
        name="encryption"
        value={formData.encryption || "nopass"}
        onChange={onChange}
        className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      >
        <option value="WPA">WPA/WPA2</option>
        <option value="WEP">WEP</option>
        <option value="nopass">None</option>
      </select>
    </div>
  </>
);

export default WifiForm;
