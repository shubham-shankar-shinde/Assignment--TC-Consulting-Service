import React, { useState } from "react";
import { Send, Loader } from "lucide-react";

export default function AIAssistant({ jobs }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      text: "Hi! I'm your AI Job Assistant. I can help you find jobs, answer questions about the platform, or give you recommendations. Try asking me things like:\n\n• 'Show me remote React jobs'\n• 'Find UX jobs requiring Figma'\n• 'Which jobs have the highest match scores?'\n• 'How does matching work?'",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: "user",
      text: input,
    };

    setMessages([...messages, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      let response = generateAIResponse(input.toLowerCase(), jobs);
      const botMessage = {
        id: messages.length + 2,
        type: "bot",
        text: response,
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const generateAIResponse = (input, jobs) => {
    // Platform help questions
    if (input.includes("resume")) {
      return "You can upload your resume on the first screen when you start using JobMatch AI. Just drag and drop a PDF or TXT file, or paste your resume text directly. You can update it anytime by refreshing the page.";
    }
    if (input.includes("how") && input.includes("match")) {
      return "Our AI matches jobs to your resume by analyzing key skills, experience, and qualifications. Each job gets a score from 0-100%:\n\n🟢 Green (>70%): Strong match\n🟡 Yellow (40-70%): Good potential\n⚪ Gray (<40%): Basic fit\n\nWe show 'Best Matches' at the top of the feed!";
    }
    if (input.includes("application")) {
      return "Click the 'Apply' button on any job. Your browser will open the job application. When you return here, we'll ask if you applied. You can track all your applications in the 'Applications' tab and update their status (Applied, Interview, Offer, Rejected).";
    }

    // Job filtering queries
    if (input.includes("remote")) {
      const remoteJobs = jobs.filter((j) => j.work_mode === "Remote");
      if (remoteJobs.length === 0) {
        return "No remote jobs found at the moment.";
      }
      return `Found ${remoteJobs.length} remote job(s):\n\n${remoteJobs
        .map((j) => `• ${j.title} at ${j.company} - ${j.matchScore}% match`)
        .join("\n")}\n\nCheck the Job Feed for full details!`;
    }

    if (input.includes("react")) {
      const reactJobs = jobs.filter(
        (j) =>
          j.title.toLowerCase().includes("react") ||
          j.description.toLowerCase().includes("react")
      );
      if (reactJobs.length === 0) {
        return "No React jobs found at the moment. Try checking back later!";
      }
      return `Found ${reactJobs.length} React job(s):\n\n${reactJobs
        .map((j) => `• ${j.title} - ${j.matchScore}% match`)
        .join("\n")}`;
    }

    if (input.includes("highest") || input.includes("best")) {
      const topJobs = [...jobs]
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3);
      return `Top 3 jobs with highest match scores:\n\n${topJobs
        .map(
          (j) =>
            `• ${j.title} at ${j.company} - ${j.matchScore}% match\n  ${j.matchExplanation}`
        )
        .join("\n\n")}`;
    }

    // Default response
    return "I can help you find jobs! Try asking me:\n\n• 'Show me remote React jobs'\n• 'Find the highest matching jobs'\n• 'How does job matching work?'\n• 'Where do I see my applications?'\n\nWhat would you like to know?";
  };

  return (
    <div className="h-screen flex flex-col bg-linear-to-br from-indigo-50 via-white to-blue-50 p-5">
      <div className="mb-6 bg-white rounded-xl shadow-md p-4 border-l-4 border-indigo-600">
        <h2 className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-2">
          <span className="text-3xl">🤖</span> AI Assistant
        </h2>
        <p className="text-sm text-gray-600 mt-2">
          💡 Smart job recommendations & guidance
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto mb-5 space-y-4 px-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.type === "user" ? "justify-end" : "justify-start"
            } animate-fadeIn`}
          >
            <div
              className={`max-w-xs lg:max-w-md p-4 rounded-xl text-sm transition-all ${
                msg.type === "user"
                  ? "bg-linear-to-br from-indigo-600 to-blue-600 text-white rounded-br-none shadow-lg hover:shadow-xl"
                  : "bg-white text-gray-800 shadow-md hover:shadow-lg rounded-bl-none border-2 border-indigo-100"
              }`}
            >
              {msg.text.split("\n").map((line, i) => (
                <p
                  key={i}
                  className={`mb-2 last:mb-0 leading-relaxed ${
                    msg.type === "bot" ? "font-medium" : "font-normal"
                  }`}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-fadeIn">
            <div className="bg-white text-gray-800 shadow-md p-4 rounded-xl rounded-bl-none border-2 border-indigo-100 flex items-center gap-3">
              <Loader size={18} className="animate-spin text-indigo-600" />
              <span className="text-sm font-medium text-gray-700">
                AI is thinking...
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-3 bg-white rounded-xl shadow-lg p-3 border-2 border-indigo-100 hover:border-indigo-300 transition">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Ask me about jobs, skills, or how to use JobMatch..."
          className="flex-1 px-4 py-3 border-none focus:outline-none text-sm text-gray-800 placeholder-gray-500"
        />
        <button
          onClick={handleSendMessage}
          disabled={!input.trim() || isLoading}
          className="bg-linear-to-r from-indigo-600 to-blue-600 text-white px-4 py-3 rounded-lg hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-md hover:shadow-lg font-bold"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
