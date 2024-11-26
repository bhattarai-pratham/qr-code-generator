import React from "react";

interface PhoneFormProps {
  formData: { phone?: string; message?: string };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const PhoneForm: React.FC<PhoneFormProps> = ({ formData, onChange }) => (
  <>
    <div className="mb-4">
      <label className="block mb-2">Phone Number:</label>
      <input
        type="tel"
        name="phone"
        value={formData.phone || ""}
        onChange={onChange}
        placeholder="+1234567890"
        className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />
    </div>
    <div className="mb-4">
      <label className="block mb-2">Message (Optional):</label>
      <textarea
        name="message"
        value={formData.message || ""}
        onChange={onChange}
        className="w-full p-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      />
    </div>
  </>
);

export default PhoneForm;
