import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { complaintApi } from "../../services/api";
import StatusBadge from "../ui/StatusBadge";
import LoadingSpinner from "../ui/LoadingSpinner";
import StatusUpdateModal from "./StatusUpdateModal";
import {
  HiOutlineArrowLeft,
  HiOutlineUserCircle,
  HiOutlinePencilAlt,
  HiOutlineClock,
  HiOutlineChatAlt2,
} from "react-icons/hi";

export default function ComplaintDetail() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchComplaint();
  }, [id]);

  async function fetchComplaint() {
    try {
      const res = await complaintApi.getById(id);
      setComplaint(res.data.data);
    } catch (error) {
      console.error("Failed to fetch complaint", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <LoadingSpinner size="lg" />;
  if (!complaint)
    return (
      <div className="text-center py-12 text-gray-500">Complaint not found.</div>
    );

  return (
    <div>
      <Link
        to="/admin/complaints"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 font-medium text-sm"
      >
        <HiOutlineArrowLeft className="w-4 h-4" />
        Back to List
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 sm:p-8">
            <div className="flex justify-between items-start mb-6 gap-4">
              <div>
                <span className="inline-block px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-mono text-sm font-semibold tracking-wider mb-2">
                  {complaint.ticketId}
                </span>
                <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                  {complaint.title}
                </h2>
              </div>
              <StatusBadge status={complaint.status} />
            </div>

            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {complaint.description}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 sm:p-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <HiOutlineChatAlt2 className="w-5 h-5 text-gray-500" />
                Resolution / Admin Remark
              </h3>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium shadow-sm"
              >
                <HiOutlinePencilAlt className="w-4 h-4" />
                Update Status
              </button>
            </div>

            {complaint.adminRemark ? (
              <div className="bg-blue-50 rounded-md p-4 border border-blue-100">
                <p className="text-blue-900 whitespace-pre-wrap text-sm">
                  {complaint.adminRemark}
                </p>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-md p-6 text-center border border-dashed border-gray-300">
                <p className="text-gray-500 text-sm">
                  No remarks added yet. Click update status to add a resolution
                  message.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
              Details
            </h3>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Category</p>
                <p className="text-sm font-medium text-gray-900">
                  {complaint.category}
                </p>
              </div>
              
              <div className="h-px bg-gray-100" />

              <div>
                <p className="text-xs text-gray-500 mb-1">Submitted By</p>
                {complaint.isAnonymous ? (
                  <div className="flex items-center gap-1.5 text-sm text-gray-600 font-medium bg-gray-100 w-fit px-2 py-1 rounded">
                    <HiOutlineUserCircle className="w-4 h-4" />
                    Anonymous
                  </div>
                ) : (
                  <p className="text-sm font-medium text-gray-900 font-mono">
                    {complaint.studentId || "N/A"}
                  </p>
                )}
              </div>

              <div className="h-px bg-gray-100" />

              <div>
                <p className="text-xs text-gray-500 mb-1">Timestamps</p>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <HiOutlineClock className="w-4 h-4 text-gray-400" />
                    Created: {new Date(complaint.createdAt).toLocaleString()}
                  </div>
                  <div className="flex items-center gap-2">
                    <HiOutlineClock className="w-4 h-4 text-gray-400" />
                    Updated: {new Date(complaint.updatedAt).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StatusUpdateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        complaint={complaint}
        onSuccess={(updatedData) => {
          setComplaint({ ...complaint, ...updatedData });
          setIsModalOpen(false);
        }}
      />
    </div>
  );
}
