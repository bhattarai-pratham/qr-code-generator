import React from "react";

interface EmailFormProps {
  formData: { email?: string; subject?: string; body?: string };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const EmailForm: React.FC<EmailFormProps> = ({ formData, onChange }) => (
  <>
    <div className="mb-4">
      <label className="block mb-2">Email Address:</label>
      <input
        type="email"
        name="email"
        value={formData.email || ""}
        onChange={onChange}
        placeholder="example@example.com"
        className="w-full p-2 border rounded-md bg-[#0F2457] text-[#F5F5F5]"
      />
    </div>
    <div className="mb-4">
      <label className="block mb-2">Subject (Optional):</label>
      <input
        type="text"
        name="subject"
        value={formData.subject || ""}
        onChange={onChange}
        className="w-full p-2 border rounded-md bg-[#0F2457]  text-[#F5F5F5] "
      />
    </div>
    <div className="mb-4">
      <label className="block mb-2">Message (Optional):</label>
      <textarea
        name="body"
        value={formData.body || ""}
        onChange={onChange}
        className="w-full p-2 border rounded-md bg-[#0F2457]  text-[#F5F5F5] "
      />
    </div>
  </>
);

export default EmailForm;
