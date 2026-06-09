import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { complaintApi } from "../../services/api";
import StatusBadge from "../ui/StatusBadge";
import LoadingSpinner from "../ui/LoadingSpinner";
import {
  HiOutlineFilter,
  HiOutlineSearch,
  HiOutlineEye,
  HiOutlineUserCircle,
} from "react-icons/hi";

export default function ComplaintList() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [filters, setFilters] = useState({
    page: 1,
    status: "",
    category: "",
    search: "",
  });

  useEffect(() => {
    fetchComplaints();
  }, [filters.page, filters.status, filters.category]);

  async function fetchComplaints() {
    setLoading(true);
    try {
      const res = await complaintApi.getAll(filters);
      setComplaints(res.data.data);
      setPagination(res.data.pagination);
    } catch (error) {
      console.error("Failed to fetch complaints", error);
    } finally {
      setLoading(false);
    }
  }

  function handleFilterChange(e) {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value, page: 1 }));
  }

  function handleSearch(e) {
    e.preventDefault();
    fetchComplaints();
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
        <h2 className="text-xl font-bold text-gray-900">Complaints</h2>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <form
            onSubmit={handleSearch}
            className="flex-1 md:w-64 relative min-w-[200px]"
          >
            <input
              type="text"
              name="search"
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              placeholder="Search ID or Title..."
              className="w-full pl-9 pr-3 py-1.5 rounded-md bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-1 focus:ring-blue-500 text-sm focus:outline-none"
            />
            <HiOutlineSearch className="absolute left-3 top-2 w-4 h-4 text-gray-400" />
            <button type="submit" className="hidden" />
          </form>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border border-gray-300">
            <HiOutlineFilter className="w-4 h-4 text-gray-400" />
            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className="bg-transparent text-sm text-gray-700 focus:outline-none appearance-none pr-4"
            >
              <option value="">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="RESOLVED">Resolved</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="px-3 py-1.5 rounded-md bg-white border border-gray-300 text-sm text-gray-700 focus:outline-none appearance-none"
          >
            <option value="">All Categories</option>
            <option value="ACADEMICS">Academics</option>
            <option value="HOSTEL">Hostel</option>
            <option value="INFRASTRUCTURE">Infrastructure</option>
            <option value="RAGGING">Ragging</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden flex-1 flex flex-col">
        {loading ? (
          <LoadingSpinner size="lg" />
        ) : complaints.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <HiOutlineFilter className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>No complaints found matching the criteria.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 font-semibold">Ticket ID</th>
                  <th className="px-6 py-3 font-semibold">Title & Description</th>
                  <th className="px-6 py-3 font-semibold">Student</th>
                  <th className="px-6 py-3 font-semibold">Category</th>
                  <th className="px-6 py-3 font-semibold">Status</th>
                  <th className="px-6 py-3 font-semibold">Date</th>
                  <th className="px-6 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {complaints.map((c) => (
                  <tr
                    key={c.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-mono font-medium text-blue-600 whitespace-nowrap">
                      {c.ticketId}
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <div className="font-semibold text-gray-900 truncate">
                        {c.title}
                      </div>
                      <div className="text-xs text-gray-500 truncate">{c.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {c.isAnonymous ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-xs font-medium">
                          <HiOutlineUserCircle className="w-3.5 h-3.5" />
                          Anonymous
                        </span>
                      ) : (
                        <span className="text-gray-700 font-medium">{c.studentId || "N/A"}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-gray-700">{c.category}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-500">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <Link
                        to={`/admin/complaints/${c.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded text-blue-600 hover:bg-blue-50 transition-colors text-xs font-medium"
                      >
                        <HiOutlineEye className="w-4 h-4" />
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex items-center justify-between mt-auto">
            <span className="text-sm text-gray-500">
              Showing page {pagination.page} of {pagination.totalPages} (
              {pagination.total} total)
            </span>
            <div className="flex gap-2">
              <button
                disabled={pagination.page === 1}
                onClick={() =>
                  setFilters((p) => ({ ...p, page: p.page - 1 }))
                }
                className="px-3 py-1.5 rounded bg-white border border-gray-300 text-gray-700 disabled:opacity-50 hover:bg-gray-50 transition-colors text-sm font-medium shadow-sm"
              >
                Previous
              </button>
              <button
                disabled={pagination.page === pagination.totalPages}
                onClick={() =>
                  setFilters((p) => ({ ...p, page: p.page + 1 }))
                }
                className="px-3 py-1.5 rounded bg-white border border-gray-300 text-gray-700 disabled:opacity-50 hover:bg-gray-50 transition-colors text-sm font-medium shadow-sm"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
