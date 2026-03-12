import { useState } from "react";
import { generateReportData } from "../data/mockData";

export default function AddReportModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ title: "", subtitle: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.subtitle.trim()) errs.subtitle = "Subtitle is required";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    onAdd({
      id: `report-${Date.now()}`,
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      data: generateReportData(Date.now() % 100),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Create New Report</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => {
                setForm({ ...form, title: e.target.value });
                setErrors({ ...errors, title: "" });
              }}
              placeholder="Enter report title"
              className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.title ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subtitle <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => {
                setForm({ ...form, subtitle: e.target.value });
                setErrors({ ...errors, subtitle: "" });
              }}
              placeholder="Enter report subtitle"
              className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.subtitle ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors.subtitle && (
              <p className="text-red-500 text-xs mt-1">{errors.subtitle}</p>
            )}
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 text-gray-700 rounded-lg py-2 text-sm hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-indigo-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-700 transition"
            >
              Add Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
