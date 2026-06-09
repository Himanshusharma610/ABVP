import { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { HiOutlineX } from "react-icons/hi";
import { complaintApi } from "../../services/api";
import toast from "react-hot-toast";

export default function StatusUpdateModal({
  isOpen,
  onClose,
  complaint,
  onSuccess,
}) {
  const [formData, setFormData] = useState({
    status: "",
    adminRemark: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (complaint && isOpen) {
      setFormData({
        status: complaint.status,
        adminRemark: complaint.adminRemark || "",
      });
    }
  }, [complaint, isOpen]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await complaintApi.updateStatus(complaint.id, formData);
      toast.success("Status updated successfully");
      onSuccess(res.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div
        className="fixed inset-0 bg-gray-900/50"
        aria-hidden="true"
      />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-lg bg-white border border-gray-200 text-left align-middle shadow-xl transition-all">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <Dialog.Title
              as="h3"
              className="text-lg font-bold leading-6 text-gray-900"
            >
              Update Complaint Status
            </Dialog.Title>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 transition-colors"
            >
              <HiOutlineX className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, status: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-md bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="PENDING">Pending</option>
                <option value="UNDER_REVIEW">Under Review</option>
                <option value="RESOLVED">Resolved</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Admin Remark / Resolution Note
              </label>
              <textarea
                value={formData.adminRemark}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    adminRemark: e.target.value,
                  }))
                }
                rows={4}
                placeholder="Explain the action taken or resolution..."
                className="w-full px-3 py-2 rounded-md bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none text-sm"
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 flex items-center text-sm"
              >
                {loading ? (
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
