import React from "react";

interface TextFormProps {
  formData: { text?: string };
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const TextForm: React.FC<TextFormProps> = ({ formData, onChange }) => (
  <div className="mb-4">
    <label className="block mb-2">Text:</label>
    <textarea
      name="text"
      value={formData.text || ""}
      onChange={onChange}
      className="w-full p-2 border rounded-md bg-[#0F2457] text-[#F5F5F5]"
    />
  </div>
);

export default TextForm;
