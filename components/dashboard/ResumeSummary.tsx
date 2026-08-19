"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getAllResumeSummary } from "../utils/api";
import {
  TrendingUp,
  Users,
  Award,
  Clock,
  Mail,
  Phone,
  Linkedin,
  Github,
  User,
  FileText,
  CheckCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface ResumeSummaryProps {
  token: string;
}

export default function ResumeSummary({ token }: ResumeSummaryProps) {
  const [summaryData, setSummaryData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0); // MUI zero-based
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [totalRows, setTotalRows] = useState(0);
  const router = useRouter(); // Initialize router

  const handleResumeClick = (resumeId: string) => {
    // Navigate to analysis page with resume ID
    router.push(`/analysis?id=${resumeId}`);
  };
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);

        const data = await getAllResumeSummary(
          token,
          page + 1, // backend 1-based
          rowsPerPage,
        );

        setSummaryData(data.data);
        setTotalRows(data.data.summary.totalResumes);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchSummary();
  }, [token, page, rowsPerPage]);

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto py-12 px-6 md:px-12 lg:px-20">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-white rounded w-64"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-gray-100 rounded-2xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !summaryData) {
    return (
      <div className="w-full max-w-7xl mx-auto py-12 px-6 md:px-12 lg:px-20">
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700">
          {error || "No summary data available"}
        </div>
      </div>
    );
  }

  const { summary, resumes, count, lastUpdated } = summaryData;
  const { personalInfoStats, byStatus } = summary;

  // Format date
  const formattedDate = new Date(lastUpdated).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="w-full bg-gradient-to-b from-white mt-6 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          {/* Status Badges */}
          <div className="flex flex-wrap gap-3 mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
              <CheckCircle className="w-4 h-4" />
              {byStatus.completed} Completed
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              <Clock className="w-4 h-4" />
              {byStatus.processing} Processing
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-full text-sm font-medium">
              <FileText className="w-4 h-4" />
              {byStatus.failed} Failed
            </div>
          </div>
        </motion.div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Resumes */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-50 rounded-xl">
                <FileText className="w-6 h-6 text-[#5B7BF5]" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">
              {summary.totalResumes}
            </h3>
            <p className="text-gray-600 text-sm">Total Resumes Analyzed</p>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Students:</span>
                <span className="font-semibold text-gray-900">
                  {summary.studentResumes}
                </span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-gray-600">Professionals:</span>
                <span className="font-semibold text-gray-900">
                  {summary.professionalResumes}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Average Score */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-50 rounded-xl">
                <Award className="w-6 h-6 text-[#8B5CF6]" />
              </div>
              <div className="text-sm font-semibold px-3 py-1 bg-purple-50 text-purple-700 rounded-full">
                {summary.averageScore}%
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">
              {summary.averageScore}%
            </h3>
            <p className="text-gray-600 text-sm">Average Score</p>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Best Score:</span>
                <span className="font-semibold text-green-600">
                  {summary.bestScore}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-[#5B7BF5] h-2 rounded-full"
                  style={{ width: `${summary.averageScore}%` }}
                ></div>
              </div>
            </div>
          </motion.div>

          {/* Contact Info Stats */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-50 rounded-xl">
                <Users className="w-6 h-6 text-[#10B981]" />
              </div>
              <div className="text-sm font-semibold px-3 py-1 bg-green-50 text-green-700 rounded-full">
                {personalInfoStats.averageContactInfo}/10
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">
              Contact Info
            </h3>
            <p className="text-gray-600 text-sm">Average completeness</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">Email</span>
                </div>
                <span className="font-semibold text-gray-900">
                  {personalInfoStats.resumesWithEmail}/{summary.totalResumes}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">Phone</span>
                </div>
                <span className="font-semibold text-gray-900">
                  {personalInfoStats.resumesWithPhone}/{summary.totalResumes}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">LinkedIn</span>
                </div>
                <span className="font-semibold text-gray-900">
                  {personalInfoStats.resumesWithLinkedIn}/{summary.totalResumes}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Name Extraction */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-50 rounded-xl">
                <User className="w-6 h-6 text-[#F59E0B]" />
              </div>
              <div className="text-sm font-semibold px-3 py-1 bg-orange-50 text-orange-700 rounded-full">
                {summary.totalResumes - personalInfoStats.resumesWithoutName}/
                {summary.totalResumes}
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">
              Name Detection
            </h3>
            <p className="text-gray-600 text-sm">
              Resumes with extracted names
            </p>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">From Email:</span>
                  <span className="font-semibold text-gray-900">
                    {personalInfoStats.resumesWithNameFromEmail}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-[#5B7BF5] h-2 rounded-full"
                    style={{
                      width: `${(personalInfoStats.resumesWithNameFromEmail / summary.totalResumes) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">From Content:</span>
                  <span className="font-semibold text-gray-900">
                    {personalInfoStats.resumesWithNameFromParsedData}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-[#10B981] h-2 rounded-full"
                    style={{
                      width: `${(personalInfoStats.resumesWithNameFromParsedData / summary.totalResumes) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
              <div className="text-sm text-center pt-2 border-t border-gray-100">
                <span className="text-gray-600">Missing names: </span>
                <span className="font-semibold text-red-600">
                  {personalInfoStats.resumesWithoutName}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent Resumes Table */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900">
              Recent Resumes
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Resume
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Uploaded
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact Info
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {resumes.map((resume: any, index: number) => (
                  <tr
                    key={resume.resumeId}
                    className="hover:bg-gray-50 transition-colors"
                    onClick={() => handleResumeClick(resume.resumeId)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap cursor-pointer">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-[#5B7BF5]" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {resume.personalInfo.name || "Unknown"}
                          </div>
                          <div className="text-sm text-gray-500 truncate max-w-[200px]">
                            {resume.originalFileName}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          resume.status === "COMPLETED"
                            ? "bg-green-100 text-green-800"
                            : resume.status === "PROCESSING"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {resume.status === "COMPLETED" && (
                          <CheckCircle className="w-3 h-3 mr-1" />
                        )}
                        {resume.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-3">
                          <div
                            className="bg-[#5B7BF5] h-2 rounded-full"
                            style={{
                              width: `${resume.scores.overall.percentage}%`,
                            }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          {resume.scores.overall.percentage}%
                        </span>
                        <span className="ml-2 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {resume.scores.overall.grade}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`text-sm px-3 py-1 rounded-full ${
                          resume.insights.isStudentResume
                            ? "bg-purple-100 text-purple-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {resume.insights.isStudentResume
                          ? "Student"
                          : "Professional"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(resume.uploadedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {resume.personalInfo.primaryEmail && (
                          <Mail className="w-4 h-4 text-green-600" />
                        )}
                        {resume.personalInfo.primaryPhone && (
                          <Phone className="w-4 h-4 text-blue-600" />
                        )}
                        {resume.personalInfo.linkedIn && (
                          <Linkedin className="w-4 h-4 text-blue-700" />
                        )}
                        {resume.personalInfo.github && (
                          <Github className="w-4 h-4 text-gray-800" />
                        )}
                        {!resume.personalInfo.primaryEmail &&
                          !resume.personalInfo.primaryPhone &&
                          !resume.personalInfo.linkedIn &&
                          !resume.personalInfo.github && (
                            <span className="text-xs text-gray-400">
                              No contact
                            </span>
                          )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {/* Pagination */}
            {/* Minimal Pagination */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-white">
              <div className="text-sm text-gray-700">
                Showing{" "}
                <span className="font-medium">{page * rowsPerPage + 1}</span>-
                <span className="font-medium">
                  {Math.min((page + 1) * rowsPerPage, totalRows)}
                </span>{" "}
                of <span className="font-medium">{totalRows}</span>
                <select
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value));
                    setPage(0);
                  }}
                  className="rounded-md px-2 py-1 bg-white text-black focus:outline-none"
                >
                  {[5, 10, 25, 50].map((num) => (
                    <option key={num} value={num} className="text-black">
                      {num}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(p - 1, 0))}
                  disabled={page === 0}
                  className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>

                <span className="px-3 text-sm font-medium text-gray-700">
                  Page {page + 1} of {Math.ceil(totalRows / rowsPerPage)}
                </span>

                <button
                  onClick={() =>
                    setPage((p) =>
                      p < Math.ceil(totalRows / rowsPerPage) - 1 ? p + 1 : p,
                    )
                  }
                  disabled={page >= Math.ceil(totalRows / rowsPerPage) - 1}
                  className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
