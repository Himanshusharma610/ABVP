import { useState } from "react";
import { complaintApi } from "../../services/api";
import toast from "react-hot-toast";
import {
  HiOutlineDocumentAdd,
  HiOutlineAcademicCap,
  HiOutlineOfficeBuilding,
  HiOutlineCube,
  HiOutlineExclamation,
  HiOutlineDotsHorizontal,
  HiOutlineCheckCircle,
  HiOutlineClipboardCopy,
  HiOutlineShieldCheck,
} from "react-icons/hi";

const CATEGORIES = [
  { value: "ACADEMICS", label: "Academics", icon: HiOutlineAcademicCap },
  { value: "HOSTEL", label: "Hostel", icon: HiOutlineOfficeBuilding },
  { value: "INFRASTRUCTURE", label: "Infrastructure", icon: HiOutlineCube },
  { value: "RAGGING", label: "Ragging", icon: HiOutlineExclamation },
  { value: "OTHER", label: "Other", icon: HiOutlineDotsHorizontal },
];

export default function ComplaintForm() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    isAnonymous: false,
    studentId: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  
  // Captcha State
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 });
  const [captchaInput, setCaptchaInput] = useState("");

  // Initialize Captcha
  useState(() => {
    generateCaptcha();
  }, []);

  function generateCaptcha() {
    setCaptcha({
      num1: Math.floor(Math.random() * 10) + 1,
      num2: Math.floor(Math.random() * 10) + 1,
    });
    setCaptchaInput("");
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    
    // Verify Captcha
    if (parseInt(captchaInput) !== captcha.num1 + captcha.num2) {
      toast.error("Incorrect security answer. Please try again.");
      generateCaptcha();
      return;
    }

    setLoading(true);

    try {
      const payload = {
        ...formData,
        studentId: formData.isAnonymous ? null : formData.studentId || null,
      };
      const res = await complaintApi.submit(payload);
      setSuccess(res.data.data);
      setFormData({
        title: "",
        description: "",
        category: "",
        isAnonymous: false,
        studentId: "",
      });
      generateCaptcha();
      toast.success("Complaint submitted successfully!");
    } catch (err) {
      const errors = err.response?.data?.errors;
      if (errors) {
        errors.forEach((e) => toast.error(`${e.field}: ${e.message}`));
      } else {
        toast.error(err.response?.data?.message || "Failed to submit complaint");
      }
    } finally {
      setLoading(false);
    }
  }

  function copyTicketId() {
    navigator.clipboard.writeText(success.ticketId);
    toast.success("Ticket ID copied to clipboard!");
  }

  // Success state
  if (success) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <HiOutlineCheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Complaint Submitted!
          </h2>
          <p className="text-gray-600 mb-6 text-sm">
            Your complaint has been received. Save your ticket ID to track the
            status.
          </p>

          <div className="bg-gray-50 rounded border border-gray-200 p-4 mb-6">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
              Your Ticket ID
            </p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl font-mono font-bold text-blue-700 tracking-wider">
                {success.ticketId}
              </span>
              <button
                onClick={copyTicketId}
                className="p-1.5 rounded text-gray-500 hover:bg-gray-200 hover:text-gray-900"
                title="Copy ticket ID"
              >
                <HiOutlineClipboardCopy className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setSuccess(null)}
              className="flex-1 px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium text-sm"
            >
              Submit Another
            </button>
            <a
              href={`/track?ticket=${success.ticketId}`}
              className="flex-1 px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm"
            >
              Track Status
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div className="flex items-center gap-2 mb-4">
            <input
              type="checkbox"
              id="isAnonymous"
              name="isAnonymous"
              checked={formData.isAnonymous}
              onChange={handleChange}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="isAnonymous" className="text-sm font-medium text-gray-700">
              Submit Anonymously
            </label>
          </div>

          {!formData.isAnonymous && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Student ID
              </label>
              <input
                type="text"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="e.g., STU2024001"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Complaint Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              minLength={5}
              maxLength={255}
              placeholder="Brief summary"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CATEGORIES.map(({ value, label, icon: Icon }) => (
                <label
                  key={value}
                  className={`flex items-center gap-2 p-3 rounded-md border cursor-pointer ${
                    formData.category === value
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  <input
                    type="radio"
                    name="category"
                    value={value}
                    checked={formData.category === value}
                    onChange={handleChange}
                    className="sr-only"
                    required
                  />
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Detailed Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              minLength={20}
              rows={4}
              placeholder="Provide a detailed description..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none"
            />
          </div>

          {/* Captcha Section */}
          <div className="bg-orange-50 border border-orange-100 rounded-lg p-4 flex flex-col sm:flex-row items-center gap-4 justify-between">
            <div className="flex items-center gap-2">
              <HiOutlineShieldCheck className="w-6 h-6 text-orange-600" />
              <label className="text-sm font-medium text-gray-800">
                Security Question: What is <span className="font-bold text-lg text-orange-600 mx-1">{captcha.num1} + {captcha.num2}</span>?
              </label>
            </div>
            <input
              type="number"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              required
              placeholder="Enter answer"
              className="w-full sm:w-32 px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500 text-center font-bold"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            ) : (
              <>
                <HiOutlineDocumentAdd className="w-4 h-4" />
                Submit Complaint
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
