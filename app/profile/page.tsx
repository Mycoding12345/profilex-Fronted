"use client";

import Navbar from "@/components/dashboard/Navbar";
import Footer from "@/components/Footer/Footer";
import {
    AccountSettingsModal,
  AddAchievementModal,
  AddEducationModal,
  AddExperienceModal,
  AddSkillModal,
  ExportProfileModal,
  ShareProfileModal,
  UploadResumeModal,
  ViewAllRecommendationsModal,
  ViewDetailedAnalyticsModal,
} from "@/components/Profile/ProfileModals";
import { useState, useEffect } from "react";
import {
  FaRobot,
  FaCheckCircle,
  FaUser,
  FaEdit,
  FaChartLine,
  FaBriefcase,
  FaGraduationCap,
  FaAward,
  FaStar,
  FaDownload,
  FaShare,
  FaCopy,
  FaEye,
  FaEyeSlash,
  FaCalendar,
  FaMapMarker,
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaGlobe,
  FaFilePdf,
  FaFileWord,
  FaCog,
  FaSync,
  FaUpload,
  FaTrash,
  FaPlus,
  FaTimes,
  FaCheck,
} from "react-icons/fa";

interface ResumeItem {
  id: number;
  name: string;
  uploadDate: string;
  score: number;
  size: string;
  format: string;
  isPublic: boolean;
}

interface Skill {
  id: number;
  name: string;
  level: number; // 1-5
  category: string;
}

interface Experience {
  id: number;
  company: string;
  role: string;
  duration: string;
  description: string;
}

interface Education {
  id: number;
  institution: string;
  degree: string;
  duration: string;
  gpa?: string;
}

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditing, setIsEditing] = useState(false);
  const [showPrivateLink, setShowPrivateLink] = useState(false);
  // Add these state variables after your existing states
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  // Add these state variables
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [showExperienceModal, setShowExperienceModal] = useState(false);
  const [showEducationModal, setShowEducationModal] = useState(false);
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [showAccountSettings, setShowAccountSettings] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [userData, setUserData] = useState({
    name: "John Doe",
    title: "Senior Software Engineer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    bio: "Passionate software engineer with 8+ years of experience in web development, AI technologies, and scalable systems. Successfully led multiple projects from conception to deployment.",
    avatarColor: "from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]",
    joinedDate: "January 2022",
    profileViews: 1245,
    analysisCount: 28,
    averageScore: 87,
  });

  const [resumes, setResumes] = useState<ResumeItem[]>([
    {
      id: 1,
      name: "Software Engineer Resume",
      uploadDate: "2024-01-15",
      score: 92,
      size: "245 KB",
      format: "PDF",
      isPublic: true,
    },
    {
      id: 2,
      name: "Technical Lead Resume",
      uploadDate: "2024-01-10",
      score: 88,
      size: "312 KB",
      format: "DOCX",
      isPublic: false,
    },
    {
      id: 3,
      name: "Full Stack Developer",
      uploadDate: "2023-12-20",
      score: 85,
      size: "198 KB",
      format: "PDF",
      isPublic: true,
    },
    {
      id: 4,
      name: "AI Engineer Resume",
      uploadDate: "2023-11-30",
      score: 90,
      size: "276 KB",
      format: "PDF",
      isPublic: false,
    },
  ]);

  const [skills, setSkills] = useState<Skill[]>([
    { id: 1, name: "React.js", level: 5, category: "Frontend" },
    { id: 2, name: "Next.js", level: 5, category: "Frontend" },
    { id: 3, name: "TypeScript", level: 4, category: "Frontend" },
    { id: 4, name: "Node.js", level: 4, category: "Backend" },
    { id: 5, name: "Python", level: 5, category: "Backend" },
    { id: 6, name: "Machine Learning", level: 4, category: "AI/ML" },
    { id: 7, name: "AWS", level: 3, category: "Cloud" },
    { id: 8, name: "Docker", level: 4, category: "DevOps" },
  ]);

  const [experience, setExperience] = useState<Experience[]>([
    {
      id: 1,
      company: "Google",
      role: "Senior Software Engineer",
      duration: "2020 - Present",
      description: "Led frontend development for Google Cloud Console",
    },
    {
      id: 2,
      company: "Microsoft",
      role: "Software Engineer II",
      duration: "2018 - 2020",
      description: "Developed Azure DevOps features",
    },
    {
      id: 3,
      company: "Amazon",
      role: "Software Engineer",
      duration: "2016 - 2018",
      description: "Worked on AWS Lambda services",
    },
  ]);

  const [education, setEducation] = useState<Education[]>([
    {
      id: 1,
      institution: "Stanford University",
      degree: "M.S. Computer Science",
      duration: "2014 - 2016",
      gpa: "3.9",
    },
    {
      id: 2,
      institution: "MIT",
      degree: "B.S. Computer Science",
      duration: "2010 - 2014",
      gpa: "3.8",
    },
  ]);

  const tabs = [
    { id: "overview", label: "Overview", icon: <FaUser /> },
    { id: "resumes", label: "Resumes", icon: <FaFilePdf /> },
    { id: "skills", label: "Skills", icon: <FaStar /> },
    { id: "experience", label: "Experience", icon: <FaBriefcase /> },
    { id: "education", label: "Education", icon: <FaGraduationCap /> },
    { id: "achievements", label: "Achievements", icon: <FaAward /> },
  ];

  const handleEditProfile = () => {
    setIsEditing(!isEditing);
  };

  const handleUpdateField = (field: string, value: string) => {
    setUserData({ ...userData, [field]: value });
  };

  const handleDeleteResume = (id: number) => {
    setResumes(resumes.filter((resume) => resume.id !== id));
  };

  const handleTogglePublic = (id: number) => {
    setResumes(
      resumes.map((resume) =>
        resume.id === id ? { ...resume, isPublic: !resume.isPublic } : resume,
      ),
    );
  };

  const handleAddSkill = () => {
    const newSkill: Skill = {
      id: skills.length + 1,
      name: "New Skill",
      level: 3,
      category: "Other",
    };
    setSkills([...skills, newSkill]);
  };

  const handleUpdateSkill = (id: number, field: string, value: any) => {
    setSkills(
      skills.map((skill) =>
        skill.id === id ? { ...skill, [field]: value } : skill,
      ),
    );
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const getLevelColor = (level: number) => {
    if (level >= 4)
      return "bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]";
    if (level >= 3)
      return "bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]";
    return "bg-gradient-to-r from-gray-400 to-gray-500";
  };

  return (
    <>
      <div className="min-h-screen relative overflow-hidden bg-white/90">
        {/* Background elements - SAME AS HOME PAGE */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/5 to-[#7da1ff]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-[#3a5ec4]/10 via-[#4a6fd8]/5 to-[#5d81e4]/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-to-r from-[#4a6fd8]/10 via-[#5d81e4]/5 to-[#6d91f4]/10 rounded-full blur-3xl animate-pulse delay-500" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 min-h-screen px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Profile Header */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 mb-12">
                {/* Avatar */}
                <div className="relative">
                  <div
                    className={`w-32 h-32 rounded-full bg-gradient-to-r ${userData.avatarColor} flex items-center justify-center shadow-2xl`}
                  >
                    <FaUser className="w-16 h-16 text-white" />
                  </div>
                  <button
                    onClick={handleEditProfile}
                    className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-300"
                  >
                    <FaEdit className="w-5 h-5" />
                  </button>
                </div>

                {/* Profile Info */}
                <div className="flex-1">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                    <div>
                      {isEditing ? (
                        <input
                          type="text"
                          value={userData.name}
                          onChange={(e) =>
                            handleUpdateField("name", e.target.value)
                          }
                          className="text-4xl font-bold text-gray-900 bg-transparent border-b-2 border-[#5d81e4] focus:outline-none"
                        />
                      ) : (
                        <h1 className="text-4xl font-bold text-gray-900">
                          {userData.name}
                        </h1>
                      )}

                      {isEditing ? (
                        <input
                          type="text"
                          value={userData.title}
                          onChange={(e) =>
                            handleUpdateField("title", e.target.value)
                          }
                          className="text-xl text-[#5d81e4] font-medium bg-transparent border-b-2 border-[#5d81e4] focus:outline-none mt-2"
                        />
                      ) : (
                        <p className="text-xl text-[#5d81e4] font-medium mt-2">
                          {userData.title}
                        </p>
                      )}

                      <div className="flex items-center gap-4 mt-3">
                        {isEditing ? (
                          <input
                            type="text"
                            value={userData.company}
                            onChange={(e) =>
                              handleUpdateField("company", e.target.value)
                            }
                            className="text-gray-600 bg-transparent border-b border-gray-300 focus:outline-none"
                          />
                        ) : (
                          <span className="text-gray-600 flex items-center gap-2">
                            <FaBriefcase className="w-4 h-4" />
                            {userData.company}
                          </span>
                        )}

                        {isEditing ? (
                          <input
                            type="text"
                            value={userData.location}
                            onChange={(e) =>
                              handleUpdateField("location", e.target.value)
                            }
                            className="text-gray-600 bg-transparent border-b border-gray-300 focus:outline-none"
                          />
                        ) : (
                          <span className="text-gray-600 flex items-center gap-2">
                            <FaMapMarker className="w-4 h-4" />
                            {userData.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setShowExportModal(true)}
                        className="flex items-center gap-3 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                      >
                        <FaDownload className="w-6 h-6" />
                        Export Profile
                      </button>
                      <button
                        onClick={() => setShowShareModal(true)}
                        className="flex items-center gap-2 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 text-gray-900 border-2 border-gray-300 hover:border-[#5d81e4] px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                      >
                        <FaShare className="w-5 h-5" />
                        Share
                      </button>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-white via-blue-50/20 to-indigo-50/10 rounded-xl border border-gray-200">
                      <FaEnvelope className="w-5 h-5 text-[#5d81e4]" />
                      {isEditing ? (
                        <input
                          type="email"
                          value={userData.email}
                          onChange={(e) =>
                            handleUpdateField("email", e.target.value)
                          }
                          className="flex-1 bg-transparent border-b border-gray-300 focus:outline-none"
                        />
                      ) : (
                        <span className="text-gray-900">{userData.email}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-white via-blue-50/20 to-indigo-50/10 rounded-xl border border-gray-200">
                      <FaPhone className="w-5 h-5 text-[#5d81e4]" />
                      {isEditing ? (
                        <input
                          type="tel"
                          value={userData.phone}
                          onChange={(e) =>
                            handleUpdateField("phone", e.target.value)
                          }
                          className="flex-1 bg-transparent border-b border-gray-300 focus:outline-none"
                        />
                      ) : (
                        <span className="text-gray-900">{userData.phone}</span>
                      )}
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      About
                    </h3>
                    {isEditing ? (
                      <textarea
                        value={userData.bio}
                        onChange={(e) =>
                          handleUpdateField("bio", e.target.value)
                        }
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                      />
                    ) : (
                      <p className="text-gray-700 leading-relaxed">
                        {userData.bio}
                      </p>
                    )}
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    <button className="w-10 h-10 rounded-full bg-gradient-to-r from-[#0077b5] to-[#00a0dc] flex items-center justify-center text-white hover:scale-110 transition-transform">
                      <FaLinkedin className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-900 to-gray-700 flex items-center justify-center text-white hover:scale-110 transition-transform">
                      <FaGithub className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-gradient-to-r from-[#1da1f2] to-[#1d9bf0] flex items-center justify-center text-white hover:scale-110 transition-transform">
                      <FaTwitter className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center text-white hover:scale-110 transition-transform">
                      <FaGlobe className="w-5 h-5" />
                    </button>
                    {isEditing && (
                      <button className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-300 to-gray-400 flex items-center justify-center text-white hover:scale-110 transition-transform">
                        <FaPlus className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                      <FaCalendar className="w-6 h-6 text-[#5d81e4]" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        {userData.joinedDate}
                      </div>
                      <div className="text-gray-600 text-sm">Member Since</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                      <FaEye className="w-6 h-6 text-[#5d81e4]" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        {userData.profileViews.toLocaleString()}
                      </div>
                      <div className="text-gray-600 text-sm">Profile Views</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                      <FaFilePdf className="w-6 h-6 text-[#5d81e4]" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        {userData.analysisCount}
                      </div>
                      <div className="text-gray-600 text-sm">
                        Resumes Analyzed
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                      <FaChartLine className="w-6 h-6 text-[#5d81e4]" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        {userData.averageScore}%
                      </div>
                      <div className="text-gray-600 text-sm">Avg. Score</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Navigation */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white shadow-lg"
                      : "bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 text-gray-700 hover:text-[#5d81e4] border border-gray-200 hover:border-[#5d81e4]/30"
                  }`}
                >
                  <span className="text-lg">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Profile Content */}
            <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              {/* Overview */}
              {activeTab === "overview" && (
                <div className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Recent Activity */}
                    <div className="lg:col-span-2">
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">
                          Recent Activity
                        </h2>
                        <button className="text-[#5d81e4] hover:text-[#4a6fd8] text-sm font-medium flex items-center gap-2">
                          <FaSync className="w-4 h-4" />
                          View All
                        </button>
                      </div>

                      <div className="space-y-4">
                        {[1, 2, 3].map((item) => (
                          <div
                            key={item}
                            className="p-4 bg-white/50 rounded-xl border border-gray-200 hover:border-[#5d81e4]/30 transition-colors"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-gray-900">
                                Resume Analysis Updated
                              </h3>
                              <span className="text-sm text-gray-500">
                                2 hours ago
                              </span>
                            </div>
                            <p className="text-gray-600 text-sm">
                              Your "Software Engineer Resume" score improved
                              from 85% to 92% after implementing AI suggestions.
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quick Stats */}
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Quick Stats
                      </h2>
                      <div className="space-y-4">
                        <div className="p-4 bg-white/50 rounded-xl border border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-600">
                              Profile Completeness
                            </span>
                            <span className="font-bold text-gray-900">85%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]"
                              style={{ width: "85%" }}
                            />
                          </div>
                        </div>

                        <div className="p-4 bg-white/50 rounded-xl border border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-600">
                              Skill Match Score
                            </span>
                            <span className="font-bold text-gray-900">92%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]"
                              style={{ width: "92%" }}
                            />
                          </div>
                        </div>

                        <div className="p-4 bg-white/50 rounded-xl border border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-600">
                              ATS Compatibility
                            </span>
                            <span className="font-bold text-gray-900">88%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#9b59b6] via-[#a96bc1] to-[#b77dcc]"
                              style={{ width: "88%" }}
                            />
                          </div>
                        </div>

                        <button
                          onClick={() => setShowAnalytics(true)}
                          className="w-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-[1.02]"
                        >
                          View Detailed Analytics
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Resumes */}
              {activeTab === "resumes" && (
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        My Resumes
                      </h2>
                      <p className="text-gray-600">
                        Manage and analyze your resumes
                      </p>
                    </div>
                    <button
                      onClick={() => setShowUploadModal(true)}
                      className="flex items-center gap-3 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                    >
                      <FaUpload className="w-5 h-5" />
                      Upload New Resume
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {resumes.map((resume) => (
                      <div
                        key={resume.id}
                        className="bg-white/50 rounded-xl border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden"
                      >
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div
                              className={`w-12 h-12 rounded-lg ${resume.format === "PDF" ? "bg-red-100" : "bg-blue-100"} flex items-center justify-center`}
                            >
                              <FaFilePdf
                                className={`w-6 h-6 ${resume.format === "PDF" ? "text-red-600" : "text-blue-600"}`}
                              />
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleTogglePublic(resume.id)}
                                className={`w-8 h-8 rounded-full flex items-center justify-center ${resume.isPublic ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-600"}`}
                              >
                                {resume.isPublic ? <FaEye /> : <FaEyeSlash />}
                              </button>
                              <button
                                onClick={() => handleDeleteResume(resume.id)}
                                className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-200"
                              >
                                <FaTrash className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <h3 className="font-bold text-gray-900 mb-2">
                            {resume.name}
                          </h3>

                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                              <span>Score</span>
                              <span className="font-bold text-gray-900">
                                {resume.score}%
                              </span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${resume.score >= 90 ? "bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]" : "bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]"}`}
                                style={{ width: `${resume.score}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>{resume.size}</span>
                            <span>{resume.uploadDate}</span>
                          </div>
                        </div>

                        <div className="border-t border-gray-200 p-4 bg-gradient-to-r from-white via-blue-50/20 to-indigo-50/10">
                          <div className="flex gap-2">
                            <button className="flex-1 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white py-2 rounded-lg text-sm font-medium transition-all duration-300">
                              Analyze
                            </button>
                            <button className="flex-1 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 text-gray-900 border border-gray-300 hover:border-[#5d81e4] py-2 rounded-lg text-sm font-medium transition-all duration-300">
                              Edit
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Public Link */}
                  <div className="p-6 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-xl border border-[#5d81e4]/20">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-3">
                      <FaShare className="w-5 h-5 text-[#5d81e4]" />
                      Public Profile Link
                    </h3>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 p-3 bg-white rounded-lg border border-gray-300">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-600">profilex.com/u/</span>
                          <span className="font-medium text-gray-900">
                            john-doe
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          copyToClipboard("https://profilex.com/u/john-doe")
                        }
                        className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center text-white hover:scale-110 transition-transform"
                      >
                        <FaCopy className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setShowPrivateLink(!showPrivateLink)}
                        className="w-12 h-12 rounded-lg bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 border border-gray-300 hover:border-[#5d81e4] flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        {showPrivateLink ? (
                          <FaEyeSlash className="w-5 h-5" />
                        ) : (
                          <FaEye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    {showPrivateLink && (
                      <div className="mt-4 p-4 bg-white/50 rounded-lg border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">
                            Private Link
                          </span>
                          <button
                            onClick={() =>
                              copyToClipboard(
                                "https://profilex.com/u/john-doe/private-abc123",
                              )
                            }
                            className="text-[#5d81e4] hover:text-[#4a6fd8] text-sm font-medium flex items-center gap-1"
                          >
                            <FaCopy className="w-3 h-3" />
                            Copy
                          </button>
                        </div>
                        <code className="text-sm text-gray-900 bg-gray-100 px-3 py-2 rounded block">
                          https://profilex.com/u/john-doe/private-abc123
                        </code>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Skills */}
              {activeTab === "skills" && (
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        Skills & Expertise
                      </h2>
                      <p className="text-gray-600">
                        Showcase your technical and professional skills
                      </p>
                    </div>
                    <button
                      onClick={() => setShowSkillModal(true)}
                      className="flex items-center gap-3 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                    >
                      <FaPlus className="w-5 h-5" />
                      Add Skill
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skills.map((skill) => (
                      <div
                        key={skill.id}
                        className="p-6 bg-white/50 rounded-xl border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                              <FaStar className="w-5 h-5 text-[#5d81e4]" />
                            </div>
                            <div>
                              {isEditing ? (
                                <input
                                  type="text"
                                  value={skill.name}
                                  onChange={(e) =>
                                    handleUpdateSkill(
                                      skill.id,
                                      "name",
                                      e.target.value,
                                    )
                                  }
                                  className="font-bold text-gray-900 bg-transparent border-b border-gray-300 focus:outline-none"
                                />
                              ) : (
                                <h3 className="font-bold text-gray-900">
                                  {skill.name}
                                </h3>
                              )}
                              <span className="text-sm text-gray-600">
                                {skill.category}
                              </span>
                            </div>
                          </div>
                          {isEditing && (
                            <button
                              onClick={() =>
                                handleUpdateSkill(
                                  skill.id,
                                  "level",
                                  skill.level < 5 ? skill.level + 1 : 1,
                                )
                              }
                              className="text-sm font-medium px-3 py-1 rounded-lg bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4]"
                            >
                              Level {skill.level}
                            </button>
                          )}
                        </div>

                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                            <span>Proficiency</span>
                            <span className="font-medium text-gray-900">
                              {skill.level === 5
                                ? "Expert"
                                : skill.level === 4
                                  ? "Advanced"
                                  : skill.level === 3
                                    ? "Intermediate"
                                    : "Beginner"}
                            </span>
                          </div>
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((level) => (
                              <div
                                key={level}
                                className={`flex-1 h-2 rounded-full ${level <= skill.level ? getLevelColor(skill.level) : "bg-gray-200"}`}
                              />
                            ))}
                          </div>
                        </div>

                        {isEditing && (
                          <div className="flex gap-2">
                            <button
                              onClick={() =>
                                handleUpdateSkill(
                                  skill.id,
                                  "category",
                                  "Technical",
                                )
                              }
                              className={`px-3 py-1 text-sm rounded-lg ${skill.category === "Technical" ? "bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white" : "bg-gray-100 text-gray-700"}`}
                            >
                              Technical
                            </button>
                            <button
                              onClick={() =>
                                handleUpdateSkill(skill.id, "category", "Soft")
                              }
                              className={`px-3 py-1 text-sm rounded-lg ${skill.category === "Soft" ? "bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white" : "bg-gray-100 text-gray-700"}`}
                            >
                              Soft
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Skill Categories */}
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
                      <h3 className="font-bold text-gray-900 mb-4">
                        Skill Distribution
                      </h3>
                      <div className="space-y-3">
                        {[
                          "Frontend",
                          "Backend",
                          "AI/ML",
                          "Cloud",
                          "DevOps",
                        ].map((category) => {
                          const count = skills.filter(
                            (s) => s.category === category,
                          ).length;
                          const percentage = (count / skills.length) * 100;
                          return (
                            <div key={category}>
                              <div className="flex justify-between text-sm mb-1">
                                <span className="text-gray-700">
                                  {category}
                                </span>
                                <span className="font-medium text-gray-900">
                                  {count} skills
                                </span>
                              </div>
                              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]"
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="md:col-span-2 p-6 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
                      <h3 className="font-bold text-gray-900 mb-4">
                        Skill Recommendations
                      </h3>
                      <div className="space-y-4">
                        <div className="p-4 bg-white/50 rounded-lg border border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">
                              Cloud Architecture
                            </h4>
                            <span className="text-sm px-3 py-1 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4]">
                              High Demand
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm">
                            Based on your experience, adding cloud architecture
                            skills could increase your job match rate by 35%.
                          </p>
                        </div>
                        <button
                          onClick={() => setShowRecommendations(true)}
                          className="w-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-[1.02]"
                        >
                          View All Recommendations
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Experience */}
              {activeTab === "experience" && (
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        Work Experience
                      </h2>
                      <p className="text-gray-600">
                        Your professional journey and accomplishments
                      </p>
                    </div>
                    <button
                      onClick={() => setShowExperienceModal(true)}
                      className="flex items-center gap-3 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                    >
                      <FaPlus className="w-5 h-5" />
                      Add Experience
                    </button>
                  </div>

                  <div className="space-y-6">
                    {experience.map((exp) => (
                      <div
                        key={exp.id}
                        className="p-6 bg-white/50 rounded-xl border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                              <FaBriefcase className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-gray-900">
                                {exp.role}
                              </h3>
                              <p className="text-[#5d81e4] font-medium">
                                {exp.company}
                              </p>
                              <p className="text-gray-600">{exp.duration}</p>
                            </div>
                          </div>
                          {isEditing && (
                            <div className="flex gap-2">
                              <button className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200">
                                <FaEdit className="w-4 h-4" />
                              </button>
                              <button className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-200">
                                <FaTrash className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                        <p className="text-gray-700">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {activeTab === "education" && (
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        Education
                      </h2>
                      <p className="text-gray-600">
                        Your academic background and achievements
                      </p>
                    </div>
                    <button
                      onClick={() => setShowEducationModal(true)}
                      className="flex items-center gap-3 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                    >
                      <FaPlus className="w-5 h-5" />
                      Add Education
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {education.map((edu) => (
                      <div
                        key={edu.id}
                        className="p-6 bg-white/50 rounded-xl border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300"
                      >
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                            <FaGraduationCap className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">
                              {edu.degree}
                            </h3>
                            <p className="text-[#5d81e4] font-medium">
                              {edu.institution}
                            </p>
                            <p className="text-gray-600">{edu.duration}</p>
                          </div>
                        </div>
                        {edu.gpa && (
                          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-full border border-[#5d81e4]/20">
                            <span className="font-medium text-gray-900">
                              GPA:
                            </span>
                            <span className="font-bold text-[#5d81e4]">
                              {edu.gpa}/4.0
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Achievements */}
              {activeTab === "achievements" && (
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        Achievements & Certifications
                      </h2>
                      <p className="text-gray-600">
                        Your professional accomplishments and certifications
                      </p>
                    </div>
                    <button
                      onClick={() => setShowAchievementModal(true)}
                      className="flex items-center gap-3 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
                    >
                      <FaPlus className="w-5 h-5" />
                      Add Achievement
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                      <div
                        key={item}
                        className="p-6 bg-white/50 rounded-xl border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                      >
                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center mb-4">
                          <FaAward className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">
                          AWS Certified Solutions Architect
                        </h3>
                        <p className="text-gray-600 text-sm mb-4">
                          Amazon Web Services • 2023
                        </p>
                        <div className="inline-flex px-3 py-1 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4] text-sm font-medium rounded-full border border-[#5d81e4]/20">
                          Professional
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Badges */}
                  <div className="mt-8 p-6 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">
                      Profile Badges
                    </h3>
                    <div className="flex flex-wrap gap-4">
                      {[
                        "Top Performer",
                        "Verified Expert",
                        "AI Specialist",
                        "Rising Star",
                        "Community Leader",
                      ].map((badge) => (
                        <div
                          key={badge}
                          className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg border border-gray-200"
                        >
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                            <FaCheck className="w-4 h-4 text-white" />
                          </div>
                          <span className="font-medium text-gray-900">
                            {badge}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleEditProfile}
                className="flex items-center gap-3 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <FaEdit className="w-6 h-6" />
                {isEditing ? "Save Profile" : "Edit Profile"}
              </button>
              <button
                onClick={() => setShowAccountSettings(true)}
                className="flex items-center gap-3 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 text-gray-900 border-2 border-gray-300 hover:border-[#5d81e4] px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                <FaCog className="w-6 h-6 text-[#5d81e4]" />
                Account Settings
              </button>
            </div>
          </div>
        </div>

        {/* Custom styles */}
        <style jsx>{`
          @keyframes float {
            0%,
            100% {
              transform: translateY(0px) rotate(0deg);
            }
            33% {
              transform: translateY(-10px) rotate(1deg);
            }
            66% {
              transform: translateY(5px) rotate(-1deg);
            }
          }
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }

          input:focus,
          textarea:focus {
            outline: none;
            box-shadow: 0 0 0 2px rgba(93, 129, 228, 0.2);
          }
        `}</style>
      </div>
      <Footer />
      {showUploadModal && (
        <UploadResumeModal
          isOpen={showUploadModal}
          onClose={() => setShowUploadModal(false)}
          type="upload"
          onSubmit={(data) => {
            console.log("Uploading resume:", data);
            // Add your upload logic here
            setShowUploadModal(false);
          }}
        />
      )}

      {showExportModal && (
        <ExportProfileModal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
          type="export"
          onSubmit={(data) => {
            console.log("Exporting profile:", data);
            // Add your export logic here
            setShowExportModal(false);
          }}
        />
      )}

      {showShareModal && (
        <ShareProfileModal
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          type="share"
        />
      )}

      {showSkillModal && (
        <AddSkillModal
          isOpen={showSkillModal}
          onClose={() => setShowSkillModal(false)}
          type="addSkill"
          onSubmit={(data) => {
            console.log("Adding skill:", data);
            // Add your skill logic here
            setShowSkillModal(false);
          }}
        />
      )}

      {showExperienceModal && (
        <AddExperienceModal
          isOpen={showExperienceModal}
          onClose={() => setShowExperienceModal(false)}
          type="addExperience"
          onSubmit={(data) => {
            console.log("Adding experience:", data);
            // Add your experience logic here
            setShowExperienceModal(false);
          }}
        />
      )}

      {showEducationModal && (
        <AddEducationModal
          isOpen={showEducationModal}
          onClose={() => setShowEducationModal(false)}
          type="addEducation"
          onSubmit={(data) => {
            console.log("Adding education:", data);
            // Add your education logic here
            setShowEducationModal(false);
          }}
        />
      )}

      {showAchievementModal && (
        <AddAchievementModal
          isOpen={showAchievementModal}
          onClose={() => setShowAchievementModal(false)}
          type="addAchievement"
          onSubmit={(data) => {
            console.log("Adding achievement:", data);
            // Add your achievement logic here
            setShowAchievementModal(false);
          }}
        />
      )}

      {showAccountSettings && (
        <AccountSettingsModal
          isOpen={showAccountSettings}
          onClose={() => setShowAccountSettings(false)}
        />
      )}

      {showRecommendations && (
        <ViewAllRecommendationsModal
          isOpen={showRecommendations}
          onClose={() => setShowRecommendations(false)}
        />
      )}

      {showAnalytics && (
        <ViewDetailedAnalyticsModal
          isOpen={showAnalytics}
          onClose={() => setShowAnalytics(false)}
        />
      )}
    </>
  );
}
