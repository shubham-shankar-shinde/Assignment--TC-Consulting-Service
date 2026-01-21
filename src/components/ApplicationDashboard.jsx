import React, { useState } from "react";
import {
  Calendar,
  Building2,
  MapPin,
  Briefcase,
  TrendingUp,
} from "lucide-react";

export default function ApplicationDashboard({
  applications,
  setApplications,
}) {
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  const statuses = ["Applied", "Interview", "Offer", "Rejected"];

  const filteredApplications = applications.filter(
    (app) => filterStatus === "all" || app.status === filterStatus
  );

  const sortedApplications = [...filteredApplications].sort((a, b) => {
    if (sortBy === "recent") {
      return new Date(b.appliedAt) - new Date(a.appliedAt);
    }
    if (sortBy === "match") {
      return b.matchScore - a.matchScore;
    }
    return 0;
  });

  const updateStatus = (id, newStatus) => {
    setApplications(
      applications.map((app) =>
        app.id === id ? { ...app, status: newStatus } : app
      )
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Applied":
        return "bg-blue-100 text-blue-800";
      case "Interview":
        return "bg-purple-100 text-purple-800";
      case "Offer":
        return "bg-green-100 text-green-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Applied":
        return "📤";
      case "Interview":
        return "📞";
      case "Offer":
        return "🎉";
      case "Rejected":
        return "❌";
      default:
        return "❓";
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          📊 My Applications
        </h1>
        <p className="text-gray-600">
          Track and manage all your job applications
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {["Applied", "Interview", "Offer", "Rejected"].map((status) => {
          const count = applications.filter(
            (app) => app.status === status
          ).length;
          const colors = {
            Applied: "from-blue-600 to-blue-700",
            Interview: "from-purple-600 to-purple-700",
            Offer: "from-green-600 to-green-700",
            Rejected: "from-red-600 to-red-700",
          };
          return (
            <div
              key={status}
              className={`bg-linear-to-br ${colors[status]} rounded-xl shadow-lg p-6 text-white border border-opacity-20`}
            >
              <p className="text-sm font-semibold opacity-90 mb-2">{status}</p>
              <p className="text-4xl font-bold">{count}</p>
              <p className="text-xs opacity-75 mt-2">applications</p>
            </div>
          );
        })}
      </div>

      {/* Filters and Sort */}
      <div className="bg-white rounded-xl shadow-md p-5 mb-8 border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-gray-800 mb-2">
            🔍 Filter by Status
          </label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition hover:border-gray-400"
          >
            <option value="all">All Applications</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-800 mb-2">
            ↕️ Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition hover:border-gray-400"
          >
            <option value="recent">Most Recent</option>
            <option value="match">Highest Match</option>
          </select>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-5">
        {sortedApplications.length > 0 ? (
          sortedApplications.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-indigo-200 p-6"
            >
              <div className="flex justify-between items-start mb-5">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                    {app.title}
                  </h3>
                  <div className="flex items-center gap-5 text-gray-600 mt-3 flex-wrap">
                    <span className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg hover:bg-gray-100 transition">
                      <Building2 size={18} className="text-indigo-600" />{" "}
                      <span className="font-medium">{app.company}</span>
                    </span>
                    <span className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg hover:bg-gray-100 transition">
                      <MapPin size={18} className="text-blue-600" />{" "}
                      <span className="font-medium">{app.location}</span>
                    </span>
                    <span className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg hover:bg-gray-100 transition">
                      <Calendar size={18} className="text-purple-600" />{" "}
                      <span className="font-medium">
                        {new Date(app.appliedAt).toLocaleDateString()}
                      </span>
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-4 py-3 rounded-full font-bold text-lg mb-3 ${getStatusColor(
                      app.status
                    )}`}
                  >
                    {getStatusIcon(app.status)} {app.status}
                  </span>
                  <div className="flex items-center gap-2 justify-end">
                    <TrendingUp
                      size={18}
                      className={
                        app.matchScore > 70
                          ? "text-green-600"
                          : app.matchScore >= 40
                          ? "text-yellow-600"
                          : "text-gray-400"
                      }
                    />
                    <p
                      className={`text-sm font-bold ${
                        app.matchScore > 70
                          ? "text-green-600"
                          : app.matchScore >= 40
                          ? "text-yellow-600"
                          : "text-gray-600"
                      }`}
                    >
                      {app.matchScore}%
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="mb-4 flex gap-3 flex-wrap">
                {statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => updateStatus(app.id, status)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm hover:shadow-md ${
                      app.status === status
                        ? "bg-linear-to-r from-indigo-600 to-blue-600 text-white scale-105"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              {/* Job Details */}
              <p className="text-gray-700 mb-4 leading-relaxed">
                {app.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5 bg-linear-to-r from-gray-50 to-blue-50 p-4 rounded-lg border border-gray-100">
                <div className="flex items-center gap-3 bg-white rounded-lg px-3 py-2">
                  <Briefcase size={18} className="text-indigo-600 shrink-0" />
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">TYPE</p>
                    <p className="text-sm font-bold text-gray-800">
                      {app.job_type}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white rounded-lg px-3 py-2">
                  <MapPin size={18} className="text-blue-600 shrink-0" />
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">MODE</p>
                    <p className="text-sm font-bold text-gray-800">
                      {app.work_mode}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white rounded-lg px-3 py-2">
                  <TrendingUp
                    size={18}
                    className={`shrink-0 ${
                      app.matchScore > 70
                        ? "text-green-600"
                        : app.matchScore >= 40
                        ? "text-yellow-600"
                        : "text-gray-400"
                    }`}
                  />
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">MATCH</p>
                    <p
                      className={`text-sm font-bold ${
                        app.matchScore > 70
                          ? "text-green-600"
                          : app.matchScore >= 40
                          ? "text-yellow-600"
                          : "text-gray-600"
                      }`}
                    >
                      {app.matchScore}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded text-sm text-indigo-900">
                <p className="font-semibold mb-1">🤖 AI Analysis</p>
                <p>{app.matchExplanation}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-linear-to-br from-gray-50 to-blue-50 rounded-xl border-2 border-dashed border-gray-300">
            <div className="mb-4 text-5xl">📋</div>
            <p className="text-xl font-bold text-gray-800 mb-2">
              No applications yet
            </p>
            <p className="text-gray-600 max-w-sm mx-auto">
              Start exploring job listings and applying to track your
              applications here. Your AI matching score will help you find the
              best fits!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
