import { useState, useEffect } from "react";
import { complaintApi } from "../../services/api";
import LoadingSpinner from "../ui/LoadingSpinner";
import {
  HiOutlineInbox,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
} from "react-icons/hi";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const res = await complaintApi.getStats();
      setStats(res.data.data);
    } catch (error) {
      console.error("Failed to fetch stats", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <LoadingSpinner size="lg" />;
  if (!stats) return null;

  const cards = [
    {
      title: "Total Complaints",
      value: stats.total,
      icon: HiOutlineInbox,
      color: "text-blue-600",
      bg: "bg-white border-gray-200",
      iconBg: "bg-blue-50",
    },
    {
      title: "Pending & Review",
      value: stats.pending + stats.underReview,
      icon: HiOutlineClock,
      color: "text-amber-600",
      bg: "bg-white border-gray-200",
      iconBg: "bg-amber-50",
    },
    {
      title: "Resolved",
      value: stats.resolved,
      icon: HiOutlineCheckCircle,
      color: "text-emerald-600",
      bg: "bg-white border-gray-200",
      iconBg: "bg-emerald-50",
    },
    {
      title: "Rejected",
      value: stats.rejected,
      icon: HiOutlineXCircle,
      color: "text-red-600",
      bg: "bg-white border-gray-200",
      iconBg: "bg-red-50",
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-6">Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`p-5 rounded-lg border flex items-center gap-4 ${card.bg} shadow-sm`}
          >
            <div
              className={`w-12 h-12 rounded ${card.iconBg} flex items-center justify-center ${card.color}`}
            >
              <card.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">
                {card.title}
              </p>
              <h3 className="text-2xl font-bold text-gray-900">{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Complaints by Category
          </h3>
          <div className="space-y-4">
            {stats.byCategory.map((item) => {
              const percentage =
                stats.total === 0
                  ? 0
                  : Math.round((item.count / stats.total) * 100);
              return (
                <div key={item.category}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 font-medium">
                      {item.category}
                    </span>
                    <span className="text-gray-900 font-bold">{item.count}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-1000"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
