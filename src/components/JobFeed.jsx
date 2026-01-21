import React, { useState, useMemo } from "react";
import { ChevronDown } from "lucide-react";

export default function JobFeed({ jobs = [], onApply }) {
  const [expandedFilters, setExpandedFilters] = useState(false);

  const [filters, setFilters] = useState({
    title: "",
    skills: [],
    datePosted: "any",
    jobType: "all",
    workMode: "all",
    location: "",
    matchScore: "all",
  });

  const skillOptions = [
    "React",
    "Node.js",
    "Python",
    "TypeScript",
    "CSS",
    "Express",
    "HTML",
  ];

  const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];
  const workModes = ["Remote", "Hybrid", "On-site"];

  const dateOptions = [
    { value: "any", label: "Any time" },
    { value: "24h", label: "Last 24 hours" },
    { value: "week", label: "Last week" },
    { value: "month", label: "Last month" },
  ];

  const handleSkillToggle = (skill) => {
    setFilters((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const isWithinDate = (datePosted, filter) => {
    if (filter === "any") return true;
    const now = new Date();
    const jobDate = new Date(datePosted);
    const diffDays = (now - jobDate) / (1000 * 60 * 60 * 24);

    if (filter === "24h") return diffDays <= 1;
    if (filter === "week") return diffDays <= 7;
    if (filter === "month") return diffDays <= 30;

    return true;
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (
        filters.title &&
        !job.title.toLowerCase().includes(filters.title.toLowerCase())
      )
        return false;

      if (
        filters.location &&
        !job.location.toLowerCase().includes(filters.location.toLowerCase())
      )
        return false;

      if (filters.jobType !== "all" && job.job_type !== filters.jobType)
        return false;

      if (filters.workMode !== "all" && job.work_mode !== filters.workMode)
        return false;

      if (!isWithinDate(job.date_posted, filters.datePosted)) return false;

      if (filters.matchScore === "high" && job.matchScore <= 70) return false;
      if (
        filters.matchScore === "medium" &&
        (job.matchScore < 40 || job.matchScore > 70)
      )
        return false;

      if (
        filters.skills.length > 0 &&
        !filters.skills.every((skill) =>
          job.skills?.map((s) => s.toLowerCase()).includes(skill.toLowerCase())
        )
      )
        return false;

      return true;
    });
  }, [jobs, filters]);

  const bestMatches = useMemo(
    () => [...jobs].sort((a, b) => b.matchScore - a.matchScore).slice(0, 6),
    [jobs]
  );

  const getMatchColor = (score) => {
    if (score > 70) return "bg-green-100 text-green-800";
    if (score >= 40) return "bg-yellow-100 text-yellow-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header / Search */}
      <div className="bg-gradient-to-r from-indigo-700 to-blue-600 rounded-3xl p-6 mb-8 text-white shadow-xl transform-gpu">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              JobMatch • Find Your Next Role
            </h1>
            <p className="text-indigo-100/70 mt-1 text-sm">
              Personalized matches based on your resume & AI insights
            </p>
          </div>

          <div className="flex gap-3 items-center w-full md:w-1/2">
            <input
              value={filters.title}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="Search by title, company, or keyword..."
              className="flex-1 px-4 py-3 rounded-2xl bg-white/95 text-gray-800 placeholder-gray-400 shadow-sm focus:ring-2 focus:ring-indigo-300 outline-none"
            />
            <button
              onClick={() => setExpandedFilters(!expandedFilters)}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-2xl font-semibold flex items-center gap-2"
            >
              <span>Filters</span>
              <ChevronDown
                className={`${expandedFilters ? "rotate-180" : ""} transition`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* BEST MATCHES */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">🌟 Best Matches</h2>
          <span className="text-sm text-gray-600">Top picks for you</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestMatches.map((job) => (
            <article
              key={job.id}
              className="bg-white rounded-2xl p-5 shadow-md hover:shadow-2xl transform hover:-translate-y-2 hover:scale-[1.01] transition-all border border-gray-100"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {job.title}
                      </h3>
                      <p className="text-sm text-gray-500">{job.company}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <div
                        className={`px-3 py-1 rounded-full text-sm font-bold ${getMatchColor(
                          job.matchScore
                        )}`}
                      >
                        {job.matchScore}%
                      </div>
                      <span className="mt-2 text-xs text-gray-400">
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {(job.skills || []).slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 w-28 flex flex-col items-end">
                  <button
                    onClick={() => onApply(job.applyUrl, job)}
                    className="mt-4 w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-4 py-2 rounded-xl font-semibold hover:from-indigo-700 hover:to-blue-700 transition"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FILTERS */}
      <section className="mb-8">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Advanced Filters</h3>
            <div className="text-sm text-gray-500">
              Showing {filteredJobs.length} jobs
            </div>
          </div>

          {expandedFilters && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">
                  💼 Title / Keyword
                </label>
                <input
                  value={filters.title}
                  onChange={(e) =>
                    setFilters({ ...filters, title: e.target.value })
                  }
                  className="w-full mt-2 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  placeholder="e.g. React, Backend, Designer"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  📍 Location
                </label>
                <input
                  value={filters.location}
                  onChange={(e) =>
                    setFilters({ ...filters, location: e.target.value })
                  }
                  className="w-full mt-2 px-3 py-2 border rounded-lg"
                  placeholder="City or remote"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  📅 Date
                </label>
                <select
                  value={filters.datePosted}
                  onChange={(e) =>
                    setFilters({ ...filters, datePosted: e.target.value })
                  }
                  className="w-full mt-2 px-3 py-2 border rounded-lg"
                >
                  {dateOptions.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  💻 Job Type
                </label>
                <select
                  value={filters.jobType}
                  onChange={(e) =>
                    setFilters({ ...filters, jobType: e.target.value })
                  }
                  className="w-full mt-2 px-3 py-2 border rounded-lg"
                >
                  <option value="all">All</option>
                  {jobTypes.map((j) => (
                    <option key={j} value={j}>
                      {j}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  🌐 Work Mode
                </label>
                <select
                  value={filters.workMode}
                  onChange={(e) =>
                    setFilters({ ...filters, workMode: e.target.value })
                  }
                  className="w-full mt-2 px-3 py-2 border rounded-lg"
                >
                  <option value="all">All</option>
                  {workModes.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  ⭐ Match Score
                </label>
                <select
                  value={filters.matchScore}
                  onChange={(e) =>
                    setFilters({ ...filters, matchScore: e.target.value })
                  }
                  className="w-full mt-2 px-3 py-2 border rounded-lg"
                >
                  <option value="all">All</option>
                  <option value="high">High (&gt;70%)</option>
                  <option value="medium">Medium (40-70%)</option>
                </select>
              </div>

              <div className="md:col-span-3 lg:col-span-6">
                <label className="text-sm font-medium text-gray-700">
                  🛠 Required Skills
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {skillOptions.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => handleSkillToggle(skill)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                        filters.skills.includes(skill)
                          ? "bg-indigo-600 text-white shadow"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* JOB LIST */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">📋 All Jobs</h2>
          <div className="text-sm text-gray-500">
            {filteredJobs.length} results
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-transform duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg flex items-center justify-center text-xl text-indigo-600 font-bold">
                    {job.company?.[0] || "🏢"}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {job.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {job.company} •{" "}
                          <span className="text-gray-500">{job.location}</span>
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <div
                          className={`px-3 py-1 rounded-full text-sm font-bold ${getMatchColor(
                            job.matchScore
                          )}`}
                        >
                          {job.matchScore}%
                        </div>
                        <button
                          onClick={() => onApply(job.applyUrl, job)}
                          className="mt-3 w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-indigo-700 hover:to-blue-700 transition"
                        >
                          Apply
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 mt-3 line-clamp-3">
                      {job.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {(job.skills || []).map((s) => (
                        <span
                          key={s}
                          className="text-xs bg-gray-100 px-2 py-1 rounded"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-200">
              <p className="text-gray-600 font-semibold">
                No jobs match your filters
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Try removing some filters or broaden your search.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
