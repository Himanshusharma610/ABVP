import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { complaintApi } from "../../services/api";
import StatusBadge from "../ui/StatusBadge";
import LoadingSpinner from "../ui/LoadingSpinner";
import {
  HiOutlineSearch,
  HiOutlineTicket,
  HiOutlineClock,
  HiOutlineChatAlt2,
} from "react-icons/hi";

export default function TrackComplaint() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTicket = searchParams.get("ticket") || "";

  const [ticketId, setTicketId] = useState(initialTicket);
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialTicket) {
      handleSearch(initialTicket);
    }
  }, []);

  async function handleSearch(searchId = ticketId) {
    if (!searchId.trim()) return;

    setLoading(true);
    setError(null);
    setComplaint(null);
    setSearchParams({ ticket: searchId });

    try {
      const res = await complaintApi.track(searchId);
      setComplaint(res.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not find a complaint with this Ticket ID"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Search Box */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HiOutlineTicket className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={ticketId}
              onChange={(e) => setTicketId(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Enter your Ticket ID (e.g., GRV-A7X9K2)"
              className="w-full pl-10 pr-3 py-2.5 rounded-md border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
            />
          </div>
          <button
            onClick={() => handleSearch()}
            disabled={loading || !ticketId.trim()}
            className="px-6 py-2.5 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            ) : (
              <>
                <HiOutlineSearch className="w-4 h-4" />
                Track Status
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results */}
      {loading && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 shadow-sm">
          <LoadingSpinner text="Searching for complaint..." />
        </div>
      )}

      {error && !loading && (
        <div className="bg-white rounded-lg border border-red-200 p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded bg-red-50 flex items-center justify-center mx-auto mb-3">
            <HiOutlineSearch className="w-6 h-6 text-red-500" />
          </div>
          <p className="text-red-600 font-medium">{error}</p>
          <p className="text-gray-500 text-sm mt-1">
            Please check the Ticket ID and try again.
          </p>
        </div>
      )}

      {complaint && !loading && (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs text-blue-600 font-mono font-bold tracking-wider mb-1">
                  {complaint.ticketId}
                </p>
                <h3 className="text-xl font-bold text-gray-900">
                  {complaint.title}
                </h3>
              </div>
              <StatusBadge status={complaint.status} />
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
              <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded border border-gray-200">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                {complaint.category}
              </div>
              <div className="flex items-center gap-1.5">
                <HiOutlineClock className="w-4 h-4" />
                Submitted: {new Date(complaint.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-50">
            <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <HiOutlineChatAlt2 className="w-4 h-4 text-gray-500" />
              Admin Remarks & Updates
            </h4>
            
            {complaint.adminRemark ? (
              <div className="bg-blue-50 border border-blue-100 rounded-md p-4">
                <p className="text-blue-900 text-sm whitespace-pre-wrap">
                  {complaint.adminRemark}
                </p>
                <p className="text-xs text-blue-500 mt-2">
                  Last updated: {new Date(complaint.updatedAt).toLocaleString()}
                </p>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-md p-6 text-center border-dashed">
                <p className="text-gray-500 text-sm">
                  Your complaint is currently in queue. Administrative updates will appear here once reviewed.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
