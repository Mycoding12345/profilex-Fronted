// app/analysis/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Award,
  Mail,
  Phone,
  Linkedin,
  Github,
  Globe,
  FileText,
  CheckCircle,
  AlertCircle,
  Code2,
  Clock,
  Star,
  TrendingUp,
  Zap,
  Target,
  Download,
  Sparkles,
  Brain,
  FileSearch,
  MapPin,
  Calendar,
  Building2,
  BookOpen,
  Wrench,
  Languages,
  Cpu,
  XCircle,
  Lightbulb,
  TrendingDown,
  BarChart3,
  Search,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { getResumeAnalysis } from "../utils/api";

// Types matching actual API response
interface Skill {
  name: string;
  score: number;
  matches: number;
}

interface EducationItem {
  degree: string;
  score: number;
}

interface RoleHint {
  roleType: string;
  hint: string;
  confidence: number;
  context: string;
}

interface Professionalism {
  hasExperience: boolean;
  hasEducation: boolean;
  hasSkills: boolean;
  hasSummary: boolean;
  hasAchievements: boolean;
  hasEmail: boolean;
  hasPhone: boolean;
  hasLinkedIn: boolean;
  hasGithub: boolean;
  hasPortfolio: boolean;
  properLength: boolean;
  hasTypos: boolean;
  hasGenericObjective: boolean;
  hasReferencesLine: boolean;
  hasUnprofessionalEmail: boolean;
}

interface ParsedData {
  skills: Skill[];
  experienceYears: number;
  education: EducationItem[];
  roleHints: RoleHint[];
  professionalism: Professionalism;
  wordCount: number;
  characterCount: number;
  isStudentResume: boolean;
}

interface TechnicalScore {
  score: number;
  maxPossible: number;
  skillCount: number;
  categories?: {
    customerService?: number;
    communication?: number;
    teamwork?: number;
    leadership?: number;
    technical?: number;
    other?: number;
    programming?: number;
    frontend?: number;
    backend?: number;
    database?: number;
    devops?: number;
    tools?: number;
  };
  breakdown: Skill[];
}

interface ExperienceScore {
  score: number;
  maxPossible: number;
  years: number;
  level: string;
  description: string;
}

interface EducationScore {
  score: number;
  maxPossible: number;
  degreeCount: number;
  highestDegree: string;
  degrees: string[];
}

interface ProfessionalismIndicator {
  name: string;
  present: boolean;
  points: number;
}

interface ProfessionalismScore {
  score: number;
  maxPossible: number;
  indicators: ProfessionalismIndicator[];
}

interface Scores {
  technical: TechnicalScore;
  experience: ExperienceScore;
  education: EducationScore;
  professionalism: ProfessionalismScore;
  overall: {
    totalScore: number;
    maxPossible: number;
    percentage: number;
    rating: string;
    grade: string;
  };
}

interface Feedback {
  suggestions: string[];
  strengths: string[];
  summary: string;
  analyzedAt: string;
}

interface MatchedHint {
  hint: string;
  confidence: number;
  type: string;
}

interface RoleSuitability {
  role: string;
  confidence: string;
  matchedHints: MatchedHint[];
}

interface FinalReport {
  scores: {
    technical: number;
    experience: number;
    professional: number;
  };
  roleSuitability: RoleSuitability;
  suggestions: string[];
  generatedAt: string;
}

interface TextStats {
  characterCount: number;
  wordCount: number;
  lineCount: number;
  isEmpty: boolean;
}

interface ExtractedData {
  emails: string[];
  phones: string[];
  urls: string[];
  rawTextLength: number;
  cleanedTextLength: number;
}

interface ResumeAnalysisData {
  id: string;
  fileName: string;
  status: string;
  uploadedAt: string;
  processedAt: string;
  completedAt: string;
  parsedData: ParsedData;
  scores: Scores;
  analysis: {
    feedback: Feedback;
    analyzedAt: string;
  };
  finalReport: FinalReport;
  extractedText: string;
  textStats: TextStats;
  extractedData: ExtractedData;
  isCompleted: boolean;
  isProcessing: boolean;
  hasError: boolean;
  hasAnalysis: boolean;
}

// Safe default data with all nested objects initialized
const defaultData: ResumeAnalysisData = {
  id: "",
  fileName: "resume.pdf",
  status: "COMPLETED",
  uploadedAt: new Date().toISOString(),
  processedAt: new Date().toISOString(),
  completedAt: new Date().toISOString(),
  parsedData: {
    skills: [],
    experienceYears: 0,
    education: [],
    roleHints: [],
    professionalism: {
      hasExperience: false,
      hasEducation: false,
      hasSkills: false,
      hasSummary: false,
      hasAchievements: false,
      hasEmail: false,
      hasPhone: false,
      hasLinkedIn: false,
      hasGithub: false,
      hasPortfolio: false,
      properLength: false,
      hasTypos: false,
      hasGenericObjective: false,
      hasReferencesLine: false,
      hasUnprofessionalEmail: false,
    },
    wordCount: 0,
    characterCount: 0,
    isStudentResume: false,
  },
  scores: {
    technical: {
      score: 0,
      maxPossible: 35,
      skillCount: 0,
      categories: {
        customerService: 0,
        communication: 0,
        teamwork: 0,
        leadership: 0,
        technical: 0,
        other: 0,
        programming: 0,
        frontend: 0,
        backend: 0,
        database: 0,
        devops: 0,
        tools: 0,
      },
      breakdown: [],
    },
    experience: {
      score: 0,
      maxPossible: 10,
      years: 0,
      level: "No Experience",
      description: "",
    },
    education: {
      score: 0,
      maxPossible: 10,
      degreeCount: 0,
      highestDegree: "",
      degrees: [],
    },
    professionalism: {
      score: 0,
      maxPossible: 20,
      indicators: [],
    },
    overall: {
      totalScore: 0,
      maxPossible: 75,
      percentage: 0,
      rating: "Needs Improvement",
      grade: "F",
    },
  },
  analysis: {
    feedback: {
      suggestions: [],
      strengths: [],
      summary: "",
      analyzedAt: new Date().toISOString(),
    },
    analyzedAt: new Date().toISOString(),
  },
  finalReport: {
    scores: {
      technical: 0,
      experience: 0,
      professional: 0,
    },
    roleSuitability: {
      role: "",
      confidence: "",
      matchedHints: [],
    },
    suggestions: [],
    generatedAt: new Date().toISOString(),
  },
  extractedText: "",
  textStats: {
    characterCount: 0,
    wordCount: 0,
    lineCount: 0,
    isEmpty: false,
  },
  extractedData: {
    emails: [],
    phones: [],
    urls: [],
    rawTextLength: 0,
    cleanedTextLength: 0,
  },
  isCompleted: true,
  isProcessing: false,
  hasError: false,
  hasAnalysis: true,
};

export default function AnalysisPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [data, setData] = useState<ResumeAnalysisData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "skills" | "experience" | "education">("overview");

  useEffect(() => {
    const resumeId = searchParams.get("id");
    const token = localStorage.getItem("token") || "";

    if (!resumeId || !token) {
      setError("Missing resume ID or authentication.");
      setLoading(false);
      return;
    }

    let interval: NodeJS.Timeout;

    const fetchAnalysis = async () => {
      try {
        console.log("🔄 Calling Analysis API...");

        const apiResponse = await getResumeAnalysis(resumeId, token);

        let analysisData;

        if (apiResponse.success && apiResponse.data) {
          analysisData = apiResponse.data;
        } else if (apiResponse.data) {
          analysisData = apiResponse.data;
        } else {
          analysisData = apiResponse;
        }

        console.log("📊 Status:", analysisData.status);

        // Deep merge with default data to ensure all nested objects exist
        const normalizedData = {
          ...defaultData,
          ...analysisData,
          parsedData: {
            ...defaultData.parsedData,
            ...(analysisData.parsedData || {}),
            professionalism: {
              ...defaultData.parsedData.professionalism,
              ...(analysisData.parsedData?.professionalism || {}),
            },
          },
          scores: {
            ...defaultData.scores,
            ...(analysisData.scores || {}),
            technical: {
              ...defaultData.scores.technical,
              ...(analysisData.scores?.technical || {}),
              categories: {
                ...defaultData.scores.technical.categories,
                ...(analysisData.scores?.technical?.categories || {}),
              },
            },
            experience: {
              ...defaultData.scores.experience,
              ...(analysisData.scores?.experience || {}),
            },
            education: {
              ...defaultData.scores.education,
              ...(analysisData.scores?.education || {}),
            },
            professionalism: {
              ...defaultData.scores.professionalism,
              ...(analysisData.scores?.professionalism || {}),
            },
            overall: {
              ...defaultData.scores.overall,
              ...(analysisData.scores?.overall || {}),
            },
          },
          analysis: {
            ...defaultData.analysis,
            ...(analysisData.analysis || {}),
            feedback: {
              ...defaultData.analysis.feedback,
              ...(analysisData.analysis?.feedback || {}),
            },
          },
          finalReport: {
            ...defaultData.finalReport,
            ...(analysisData.finalReport || {}),
            roleSuitability: {
              ...defaultData.finalReport.roleSuitability,
              ...(analysisData.finalReport?.roleSuitability || {}),
            },
          },
          extractedData: {
            ...defaultData.extractedData,
            ...(analysisData.extractedData || {}),
          },
          textStats: {
            ...defaultData.textStats,
            ...(analysisData.textStats || {}),
          },
        };

        setData(normalizedData);

        // Completion check
        const isDone =
          analysisData.status === "COMPLETED" ||
          analysisData.status === "ANALYZED" ||
          analysisData.isCompleted === true ||
          analysisData.hasAnalysis === true;

        if (isDone) {
          console.log("✅ Analysis Completed — Stop Polling");
          clearInterval(interval);
          setLoading(false);
        }
      } catch (err: any) {
        console.error("❌ Error:", err);
        setError(err.message);
        setLoading(false);
        clearInterval(interval);
      }
    };

    console.log("⏳ Waiting 5 seconds before first API call...");

    const timeout = setTimeout(() => {
      fetchAnalysis();
      interval = setInterval(fetchAnalysis, 2000);
    }, 5000);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <Loader2 className="w-12 h-12 text-[#5B7BF5] animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading your analysis...</p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Error Loading Analysis</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center justify-center gap-2 mx-auto px-6 py-3 bg-[#5B7BF5] text-white rounded-xl font-medium hover:bg-[#4a6ae0] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Safe destructuring with fallbacks
  const scores = data?.scores || defaultData.scores;
  const parsedData = data?.parsedData || defaultData.parsedData;
  const analysis = data?.analysis || defaultData.analysis;
  const finalReport = data?.finalReport || defaultData.finalReport;
  const extractedData = data?.extractedData || defaultData.extractedData;
  const fileName = data?.fileName || defaultData.fileName;
  const uploadedAt = data?.uploadedAt || defaultData.uploadedAt;

  const overall = scores?.overall || defaultData.scores.overall;
  const feedback = analysis?.feedback || defaultData.analysis.feedback;

  // Safe access to categories with fallback
  const categories = scores?.technical?.categories || defaultData.scores.technical.categories;

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A":
        return "text-green-600 bg-green-50 border-green-200";
      case "B":
        return "text-[#5B7BF5] bg-blue-50 border-blue-200";
      case "C":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "D":
        return "text-orange-600 bg-orange-50 border-orange-200";
      default:
        return "text-red-600 bg-red-50 border-red-200";
    }
  };

  const getScoreColor = (score: number, max = 100) => {
    const percentage = (score / max) * 100;
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-[#5B7BF5]";
    if (percentage >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  const getProgressColor = (score: number, max = 100) => {
    const percentage = (score / max) * 100;
    if (percentage >= 80) return "bg-green-500";
    if (percentage >= 60) return "bg-[#5B7BF5]";
    if (percentage >= 40) return "bg-yellow-500";
    return "bg-red-500";
  };

  // Safe skill filtering with null checks
  const technicalSkills = (parsedData?.skills || []).filter((s) =>
    ["Java", "Spring", "Php", "Vue", "Data analysis", "Excel", "Word", "Powerpoint"].some((tech) =>
      s?.name?.toLowerCase().includes(tech.toLowerCase())
    )
  );

  const softSkills = (parsedData?.skills || []).filter((s) =>
    ["Communication", "Teamwork", "Leadership", "Problem solving", "Creativity", "Interpersonal"].some((soft) =>
      s?.name?.toLowerCase().includes(soft.toLowerCase())
    )
  );

  const otherSkills = (parsedData?.skills || []).filter((s) => !technicalSkills.includes(s) && !softSkills.includes(s));

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-2 text-gray-600 hover:text-[#5B7BF5] transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back To Dashboard
          </button>
        </motion.div>

        {/* Hero Score Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] rounded-3xl p-12 border border-white/30">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3 text-blue-100">
                  <FileText className="w-5 h-5" />
                  <span className="text-sm font-medium">{fileName}</span>
                  <span className="text-blue-200">•</span>
                  <span className="text-sm">{new Date(uploadedAt).toLocaleDateString()}</span>
                </div>

                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-2">Resume Analysis</h1>
                  <p className="text-blue-100 text-lg">
                    {parsedData?.isStudentResume ? "Student Resume" : "Professional Resume"} Report
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  {extractedData?.emails?.[0] && (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 rounded-full text-sm">
                      <Mail className="w-4 h-4" />
                      {extractedData.emails[0]}
                    </span>
                  )}
                  {extractedData?.phones?.[0] && (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 rounded-full text-sm">
                      <Phone className="w-4 h-4" />
                      {extractedData.phones[0]}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 rounded-full text-sm">
                    <FileText className="w-4 h-4" />
                    {(parsedData?.wordCount || 0).toLocaleString()} words
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="relative">
                  <svg className="w-40 h-40 transform -rotate-90">
                    <circle cx="80" cy="80" r="72" stroke="rgba(255,255,255,0.3)" strokeWidth="10" fill="none" />
                    <motion.circle
                      cx="80"
                      cy="80"
                      r="72"
                      stroke="white"
                      strokeWidth="10"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 72}`}
                      initial={{ strokeDashoffset: `${2 * Math.PI * 72}` }}
                      animate={{
                        strokeDashoffset: `${2 * Math.PI * 72 * (1 - (overall?.percentage || 0) / 100)}`,
                      }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <span className="text-4xl font-bold">{overall?.percentage || 0}%</span>
                    <span className="text-sm font-medium mt-1">{overall?.grade || "N/A"} Grade</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className={`px-4 py-2 rounded-full text-sm font-bold border ${getGradeColor(overall?.grade || "F")} bg-white`}>
                    {overall?.rating || "Unknown"}
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold">{overall?.totalScore || 0}</p>
                    <p className="text-sm text-blue-200">Total Score</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            {[
              {
                label: "Technical",
                value: scores?.technical?.score || 0,
                max: scores?.technical?.maxPossible || 35,
                icon: Cpu,
              },
              {
                label: "Experience",
                value: scores?.experience?.score || 0,
                max: scores?.experience?.maxPossible || 10,
                icon: Briefcase,
              },
              {
                label: "Education",
                value: scores?.education?.score || 0,
                max: scores?.education?.maxPossible || 10,
                icon: GraduationCap,
              },
              {
                label: "Professional",
                value: scores?.professionalism?.score || 0,
                max: scores?.professionalism?.maxPossible || 20,
                icon: Star,
              },
            ].map((stat, idx) => (
              <div key={idx} className="p-4 text-center hover:bg-gray-50 transition-colors">
                <stat.icon className={`w-5 h-5 mx-auto mb-2 ${getScoreColor(stat.value, stat.max)}`} />
                <p className="text-2xl font-bold text-gray-900">
                  {stat.value}
                  <span className="text-sm text-gray-400 font-normal">/{stat.max}</span>
                </p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Detailed Analysis */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tab Navigation */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-2">
              <div className="flex gap-2">
                {[
                  { id: "overview", label: "Overview", icon: BarChart3 },
                  { id: "skills", label: "Skills", icon: Brain },
                  { id: "experience", label: "Experience", icon: Briefcase },
                  { id: "education", label: "Education", icon: GraduationCap },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-[#5B7BF5] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-50 hover:text-[#5B7BF5]"
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === "overview" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                {/* Analysis Summary */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-blue-50 rounded-xl">
                      <FileText className="w-6 h-6 text-[#5B7BF5]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Executive Summary</h2>
                      <p className="text-sm text-gray-500">AI-generated analysis</p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">{feedback?.summary || "No summary available."}</p>

                  {/* Role Suitability */}
                  {finalReport?.roleSuitability?.role && (
                    <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-5 h-5 text-[#5B7BF5]" />
                        <span className="font-semibold text-gray-900">Recommended Role</span>
                      </div>
                      <p className="text-[#5B7BF5] font-medium text-lg">{finalReport.roleSuitability.role}</p>
                      <p className="text-sm text-gray-600 mt-1">Confidence: {finalReport.roleSuitability.confidence}</p>
                    </div>
                  )}
                </div>

                {/* Strengths & Weaknesses */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-green-50 rounded-2xl border border-green-100 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <h3 className="font-bold text-gray-900">Strengths</h3>
                    </div>
                    <ul className="space-y-3">
                      {(feedback?.strengths || []).map((strength, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-green-400 rounded-full flex-shrink-0" />
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-red-50 rounded-2xl border border-red-100 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-red-100 rounded-lg">
                        <XCircle className="w-5 h-5 text-red-600" />
                      </div>
                      <h3 className="font-bold text-gray-900">Areas to Improve</h3>
                    </div>
                    <ul className="space-y-3">
                      {(feedback?.suggestions || []).map((suggestion, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0" />
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Professionalism Indicators */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-blue-50 rounded-xl">
                      <Star className="w-6 h-6 text-[#5B7BF5]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Professionalism Check</h2>
                      <p className="text-sm text-gray-500">Resume quality indicators</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { label: "Experience Section", present: parsedData?.professionalism?.hasExperience },
                      { label: "Education Section", present: parsedData?.professionalism?.hasEducation },
                      { label: "Skills Section", present: parsedData?.professionalism?.hasSkills },
                      { label: "Summary/Objective", present: parsedData?.professionalism?.hasSummary },
                      { label: "Achievements", present: parsedData?.professionalism?.hasAchievements },
                      { label: "Email Present", present: parsedData?.professionalism?.hasEmail },
                      { label: "Phone Present", present: parsedData?.professionalism?.hasPhone },
                      { label: "LinkedIn", present: parsedData?.professionalism?.hasLinkedIn },
                      { label: "GitHub", present: parsedData?.professionalism?.hasGithub },
                      { label: "Portfolio", present: parsedData?.professionalism?.hasPortfolio },
                      { label: "Proper Length", present: parsedData?.professionalism?.properLength },
                      { label: "No Typos", present: !parsedData?.professionalism?.hasTypos },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center gap-2 p-3 rounded-lg ${
                          item.present ? "bg-green-50 text-green-700" : "bg-gray-50 text-gray-500"
                        }`}
                      >
                        {item.present ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-gray-400" />
                        )}
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "skills" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {/* Technical Skills */}
                {technicalSkills.length > 0 && (
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-blue-50 rounded-xl">
                        <Cpu className="w-6 h-6 text-[#5B7BF5]" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">Technical Skills</h2>
                        <p className="text-sm text-gray-500">Programming & technical abilities</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {technicalSkills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-blue-50 text-[#5B7BF5] rounded-full text-sm font-medium border border-blue-100"
                        >
                          {skill?.name || "Unknown"} ({skill?.matches || 0})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Soft Skills */}
                {softSkills.length > 0 && (
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-blue-50 rounded-xl">
                        <Brain className="w-6 h-6 text-[#5B7BF5]" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">Soft Skills</h2>
                        <p className="text-sm text-gray-500">Interpersonal & communication abilities</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {softSkills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-blue-50 text-[#5B7BF5] rounded-full text-sm font-medium border border-blue-100"
                        >
                          {skill?.name || "Unknown"} ({skill?.matches || 0})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* All Other Skills */}
                {otherSkills.length > 0 && (
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-blue-50 rounded-xl">
                        <Wrench className="w-6 h-6 text-[#5B7BF5]" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">Other Skills</h2>
                        <p className="text-sm text-gray-500">Additional competencies</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {otherSkills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-blue-50 text-[#5B7BF5] rounded-full text-sm font-medium border border-blue-100"
                        >
                          {skill?.name || "Unknown"} ({skill?.matches || 0})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skill Categories Breakdown - FIXED WITH NULL CHECK */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                  <h3 className="font-bold text-gray-900 mb-4">Skill Categories</h3>
                  <div className="space-y-4">
                    {categories &&
                      Object.entries(categories)
                        .filter(([_, count]) => (count as number) > 0)
                        .map(([category, count]) => (
                          <div key={category}>
                            <div className="flex justify-between text-sm mb-2 capitalize">
                              <span className="text-gray-600">{category.replace(/([A-Z])/g, " $1").trim()}</span>
                              <span className="font-medium text-gray-900">{count as number} skills</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{
                                  width: `${Math.min(((count as number) / Math.max(parsedData?.skills?.length || 1, 1)) * 100, 100)}%`,
                                }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className="h-full bg-[#5B7BF5] rounded-full"
                              />
                            </div>
                          </div>
                        ))}
                    {(!categories || Object.keys(categories).length === 0) && (
                      <p className="text-gray-500 text-sm">No category data available</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "experience" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-blue-50 rounded-xl">
                        <Briefcase className="w-6 h-6 text-[#5B7BF5]" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">Work Experience</h2>
                        <p className="text-sm text-gray-500">{(parsedData?.experienceYears || 0).toFixed(1)} years total</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-bold text-[#5B7BF5]">{scores?.experience?.score || 0}</span>
                      <span className="text-gray-400 text-sm">/{scores?.experience?.maxPossible || 10}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-[#5B7BF5]" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{scores?.experience?.level || "Unknown"}</h3>
                        <p className="text-sm text-gray-600">{scores?.experience?.description || "No experience data"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Experience Score Breakdown */}
                  <div className="mt-6 space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Years of Experience</span>
                        <span className="font-medium text-gray-900">{(parsedData?.experienceYears || 0).toFixed(1)} years</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${Math.min(((parsedData?.experienceYears || 0) / 10) * 100, 100)}%`,
                          }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-[#5B7BF5] rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Role Hints */}
                {(parsedData?.roleHints || []).length > 0 && (
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-blue-50 rounded-xl">
                        <Target className="w-6 h-6 text-[#5B7BF5]" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">Detected Roles</h2>
                        <p className="text-sm text-gray-500">AI-identified position matches</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {(parsedData?.roleHints || []).slice(0, 5).map((hint, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                          <div>
                            <h4 className="font-semibold text-gray-900 capitalize">{hint?.hint || "Unknown"}</h4>
                            <p className="text-sm text-gray-500 capitalize">{hint?.roleType || "Unknown"}</p>
                          </div>
                          <div className="text-right">
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium ${
                                (hint?.confidence || 0) >= 0.8
                                  ? "bg-green-100 text-green-700"
                                  : (hint?.confidence || 0) >= 0.6
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-gray-100 text-gray-600"
                              }`}
                            >
                              {Math.round((hint?.confidence || 0) * 100)}% match
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "education" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-blue-50 rounded-xl">
                        <GraduationCap className="w-6 h-6 text-[#5B7BF5]" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">Education</h2>
                        <p className="text-sm text-gray-500">{(scores?.education?.degreeCount || 0)} degrees found</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-bold text-[#5B7BF5]">{scores?.education?.score || 0}</span>
                      <span className="text-gray-400 text-sm">/{scores?.education?.maxPossible || 10}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {(parsedData?.education || []).map((edu, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div>
                          <h4 className="font-semibold text-gray-900 capitalize">{edu?.degree || "Unknown"}</h4>
                          <p className="text-sm text-gray-500">Education Level</p>
                        </div>
                        <span className="px-3 py-1 bg-blue-100 text-[#5B7BF5] rounded-full text-sm font-medium">
                          Score: {edu?.score || 0}
                        </span>
                      </div>
                    ))}
                  </div>

                  {scores?.education?.highestDegree && (
                    <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <p className="text-sm text-gray-600 mb-1">Highest Degree Detected</p>
                      <p className="text-lg font-bold text-gray-900 capitalize">{scores.education.highestDegree}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column - Sidebar Info */}
          <div className="space-y-6">
            {/* Final Report Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] rounded-2xl shadow-lg p-6 text-white"
            >
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6" />
                <h3 className="font-bold text-lg">Quick Actions</h3>
              </div>

              <div className="space-y-3">
                {(finalReport?.suggestions || []).slice(0, 3).map((suggestion, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-blue-100">
                    <span className="mt-0.5 w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs flex-shrink-0">
                      {idx + 1}
                    </span>
                    {suggestion}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Resume Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-50 rounded-xl">
                  <FileText className="w-6 h-6 text-[#5B7BF5]" />
                </div>
                <h3 className="font-bold text-gray-900">Resume Stats</h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Word Count</span>
                  <span className="font-semibold text-gray-900">{(parsedData?.wordCount || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Characters</span>
                  <span className="font-semibold text-gray-900">{(parsedData?.characterCount || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Skills Found</span>
                  <span className="font-semibold text-gray-900">{(parsedData?.skills || []).length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-semibold text-gray-900">{(parsedData?.experienceYears || 0).toFixed(1)} years</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Student Resume</span>
                  <span className={`font-semibold ${parsedData?.isStudentResume ? "text-green-600" : "text-gray-900"}`}>
                    {parsedData?.isStudentResume ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-red-50 rounded-xl">
                  <Mail className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-bold text-gray-900">Contact Info Found</h3>
              </div>

              <div className="space-y-3">
                {(extractedData?.emails || []).length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="truncate">{extractedData.emails[0]}</span>
                    {(extractedData?.emails?.length || 0) > 1 && (
                      <span className="text-xs text-gray-400">+{(extractedData.emails.length || 0) - 1} more</span>
                    )}
                  </div>
                )}

                {(extractedData?.phones || []).length > 0 ? (
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{extractedData.phones[0]}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-yellow-600">
                    <AlertCircle className="w-4 h-4" />
                    <span>No phone number found</span>
                  </div>
                )}

                {!parsedData?.professionalism?.hasLinkedIn && (
                  <div className="flex items-center gap-2 text-sm text-yellow-600">
                    <Linkedin className="w-4 h-4" />
                    <span>No LinkedIn profile</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Action Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gray-900 rounded-2xl shadow-lg p-6 text-white"
            >
              <h3 className="font-bold text-lg mb-2">Want to improve?</h3>
              <p className="text-sm text-gray-400 mb-4">Upload an updated resume after making changes.</p>
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#5B7BF5] text-white rounded-xl font-semibold hover:bg-[#4a6ae0] transition-colors"
              >
                <TrendingUp className="w-4 h-4" />
                Re-upload Resume
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}