import React, { useState, useEffect } from "react";
import "./App.css";
import ResumeUpload from "./components/ResumeUpload";
import JobFeed from "./components/JobFeed";
import ApplicationDashboard from "./components/ApplicationDashboard";
import AIAssistant from "./components/AIAssistant";
import ApplyPopup from "./components/ApplyPopup";

export default function App() {
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [userResume, setUserResume] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [activeTab, setActiveTab] = useState("feed");
  const [showPopup, setShowPopup] = useState(false);
  const [pendingJob, setPendingJob] = useState(null);

  // Check if resume exists in localStorage
  useEffect(() => {
    const savedResume = localStorage.getItem("userResume");
    if (savedResume) {
      setResumeUploaded(true);
      setUserResume(savedResume);
    }
  }, []);

  // Mock job data (kept as fallback)
  useEffect(() => {
    if (!resumeUploaded) return;

    const mockJobs = [
      {
        id: 1,
        title: "Senior React Developer",
        company: "TechCorp",
        location: "San Francisco, CA",
        description: "Build scalable React applications with TypeScript",
        job_type: "Full-time",
        work_mode: "Remote",
        date_posted: "2024-01-18T12:00:00Z",
        applyUrl: "https://example.com/job1",
        matchScore: 85,
        matchExplanation:
          "Strong match: React, TypeScript, and 5+ years experience found in resume",
      },
      {
        id: 2,
        title: "Frontend Engineer",
        company: "StartupXYZ",
        location: "New York, NY",
        description: "Create beautiful UIs using React and Tailwind CSS",
        job_type: "Full-time",
        work_mode: "Hybrid",
        date_posted: "2024-01-19T09:00:00Z",
        applyUrl: "https://example.com/job2",
        matchScore: 72,
        matchExplanation:
          "Good match: React and CSS skills match. Missing Node.js experience.",
      },
      {
        id: 3,
        title: "Node.js Backend Developer",
        company: "CloudServices",
        location: "Remote",
        description: "Build REST APIs with Node.js and Express",
        job_type: "Full-time",
        work_mode: "Remote",
        date_posted: "2024-01-21T08:00:00Z",
        applyUrl: "https://example.com/job3",
        matchScore: 65,
        matchExplanation:
          "Partial match: Node.js experience present. Frontend focus noted.",
      },
      {
        id: 4,
        title: "Junior Web Developer",
        company: "WebAgency",
        location: "Boston, MA",
        description: "Build websites using HTML, CSS, and JavaScript",
        job_type: "Full-time",
        work_mode: "On-site",
        date_posted: "2024-01-16T10:00:00Z",
        applyUrl: "https://example.com/job4",
        matchScore: 45,
        matchExplanation:
          "Basic match: Web development skills present. Limited framework experience.",
      },
    ];

    const fetchJobs = async () => {
      // Provider credentials (set in .env as VITE_ variables)
      const rapidKey = import.meta.env.VITE_RAPIDAPI_KEY;
      const rapidHost = import.meta.env.VITE_RAPIDAPI_HOST;
      const adzunaAppId = import.meta.env.VITE_ADZUNA_APP_ID;
      const adzunaAppKey = import.meta.env.VITE_ADZUNA_APP_KEY;

      try {
        let fetched = [];

        // 1) RapidAPI JSearch (preferred if keys present)
        if (rapidKey && rapidHost) {
          const q = encodeURIComponent("react");
          const url = `https://jsearch.p.rapidapi.com/search?query=${q}&num_pages=1`;
          const res = await fetch(url, {
            headers: {
              "X-RapidAPI-Key": rapidKey,
              "X-RapidAPI-Host": rapidHost,
            },
          });
          if (!res.ok) throw new Error("JSearch fetch failed");
          const data = await res.json();
          fetched = (data.data || []).map((j, idx) => ({
            id: `jsearch-${idx}-${j.job_id || idx}`,
            title: j.job_title || "Untitled",
            company: j.employer_name || "Unknown",
            location:
              [j.job_city, j.job_country].filter(Boolean).join(", ") ||
              "Remote",
            description: j.job_description || "",
            job_type: j.job_employment_type || "Full-time",
            work_mode: j.job_working_mode || "Remote",
            date_posted: j.job_date || new Date().toISOString(),
            applyUrl: j.job_apply_link || j.job_link || "#",
            matchScore: Math.min(
              95,
              Math.max(
                30,
                Math.floor(
                  (j.job_highlights?.length || 0) * 10 + Math.random() * 30
                )
              )
            ),
            matchExplanation: "Fetched from JSearch (RapidAPI)",
            skills: [], // optional: can parse from description if needed
          }));
        }
        // 2) Adzuna (fallback if Adzuna keys present)
        else if (adzunaAppId && adzunaAppKey) {
          const country = "us";
          const q = encodeURIComponent("react");
          const url = `https://api.adzuna.com/v1/api/jobs/${country}/search/1?app_id=${adzunaAppId}&app_key=${adzunaAppKey}&what=${q}&results_per_page=20`;
          const res = await fetch(url);
          if (!res.ok) throw new Error("Adzuna fetch failed");
          const data = await res.json();
          fetched = (data.results || []).map((r, idx) => ({
            id: `adzuna-${r.id || idx}`,
            title: r.title || "Untitled",
            company: (r.company && r.company.display_name) || "Unknown",
            location:
              r.location && (r.location.display_name || "")
                ? r.location.display_name
                : "Remote",
            description: r.description || "",
            job_type: r.contract_time || "Full-time",
            work_mode: "Remote",
            date_posted: r.created || new Date().toISOString(),
            applyUrl: r.redirect_url || r.redirect_url || "#",
            matchScore: Math.min(
              95,
              Math.max(30, Math.floor((r.salary_max || 0) % 100))
            ),
            matchExplanation: "Fetched from Adzuna",
            skills: [],
          }));
        }

        // If no provider found or fetch returned empty, use mockJobs
        if (!fetched || fetched.length === 0) {
          setJobs(mockJobs);
        } else {
          setJobs(fetched);
        }
      } catch (err) {
        console.error("Job fetch error:", err);
        setJobs(mockJobs);
      }
    };

    fetchJobs();
  }, [resumeUploaded]);

  const handleResumeUpload = (resumeText) => {
    setUserResume(resumeText);
    setResumeUploaded(true);
    localStorage.setItem("userResume", resumeText);
  };

  const handleApply = (applyUrl, job) => {
    setPendingJob(job);
    setShowPopup(true);
    window.open(applyUrl, "_blank");
  };

  const handleApplicationConfirm = (status) => {
    if (pendingJob) {
      const newApplication = {
        ...pendingJob,
        appliedAt: new Date(),
        status: status,
      };
      setApplications([...applications, newApplication]);
      localStorage.setItem(
        "applications",
        JSON.stringify([...applications, newApplication])
      );
    }
    setShowPopup(false);
    setPendingJob(null);
  };

  if (!resumeUploaded) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
        <ResumeUpload onUpload={handleResumeUpload} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">JobMatch AI</h1>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab("feed")}
              className={`px-4 py-2 rounded ${
                activeTab === "feed"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              Job Feed
            </button>
            <button
              onClick={() => setActiveTab("applications")}
              className={`px-4 py-2 rounded ${
                activeTab === "applications"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              Applications ({applications.length})
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex h-screen">
        {/* Sidebar */}
        <div className="w-1/4 bg-white border-r overflow-y-auto">
          <AIAssistant jobs={jobs} />
        </div>

        {/* Main Panel */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === "feed" && (
            <JobFeed jobs={jobs} onApply={handleApply} />
          )}
          {activeTab === "applications" && (
            <ApplicationDashboard
              applications={applications}
              setApplications={setApplications}
            />
          )}
        </div>
      </div>

      {/* Apply Confirmation Popup */}
      {showPopup && pendingJob && (
        <ApplyPopup
          job={pendingJob}
          onConfirm={handleApplicationConfirm}
          onClose={() => setShowPopup(false)}
        />
      )}
    </div>
  );
}
