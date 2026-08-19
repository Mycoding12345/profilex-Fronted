"use client";

import Navbar from "@/components/dashboard/Navbar";
import Footer from "@/components/Footer/Footer";
import ExportMyDataModal, {
  ContactSupportModal,
  DeleteAccountModal,
  ViewHelpCenterModal,
} from "@/components/Setting/SettingsModals";
import { useState, useEffect } from "react";
import {
  FaRobot,
  FaCheckCircle,
  FaCog,
  FaUser,
  FaBell,
  FaShieldAlt,
  FaPalette,
  FaGlobe,
  FaFileExport,
  FaTrash,
  FaEye,
  FaEyeSlash,
  FaSave,
  FaSync,
  FaUpload,
  FaDownload,
  FaLock,
  FaEnvelope,
  FaMobile,
  FaCreditCard,
  FaQuestionCircle,
  FaArrowRight,
  FaExclamationTriangle,
  FaTimes,
  FaCheck,
  FaMoon,
  FaSun,
  FaDesktop,
} from "react-icons/fa";

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

interface SecuritySetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");
  const [showContactSupport, setShowContactSupport] = useState(false);
  const [showHelpCenter, setShowHelpCenter] = useState(false);
  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [showExportData, setShowExportData] = useState(false);
  const [notifications, setNotifications] = useState<NotificationSetting[]>([
    {
      id: "email",
      label: "Email Notifications",
      description: "Receive updates via email",
      enabled: true,
    },
    {
      id: "push",
      label: "Push Notifications",
      description: "Get browser notifications",
      enabled: true,
    },
    {
      id: "sms",
      label: "SMS Alerts",
      description: "Receive text message alerts",
      enabled: false,
    },
    {
      id: "weekly",
      label: "Weekly Reports",
      description: "Get weekly resume analysis reports",
      enabled: true,
    },
    {
      id: "promo",
      label: "Promotional Emails",
      description: "Receive offers and updates",
      enabled: false,
    },
  ]);
  const [security, setSecurity] = useState<SecuritySetting[]>([
    {
      id: "2fa",
      label: "Two-Factor Authentication",
      description: "Add an extra layer of security",
      enabled: false,
    },
    {
      id: "login-alerts",
      label: "Login Alerts",
      description: "Get notified of new logins",
      enabled: true,
    },
    {
      id: "session-timeout",
      label: "Session Timeout",
      description: "Auto-logout after 30 minutes",
      enabled: true,
    },
    {
      id: "password-change",
      label: "Password Change Reminder",
      description: "Remind to change password every 90 days",
      enabled: true,
    },
  ]);
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    company: "TechCorp Inc.",
    jobTitle: "Senior Software Engineer",
    location: "San Francisco, CA",
    bio: "Passionate software engineer with 8+ years of experience in web development and AI technologies.",
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: <FaUser /> },
    { id: "account", label: "Account", icon: <FaCog /> },
    { id: "notifications", label: "Notifications", icon: <FaBell /> },
    { id: "security", label: "Security", icon: <FaLock /> },
    { id: "appearance", label: "Appearance", icon: <FaPalette /> },
    { id: "data", label: "Data & Privacy", icon: <FaShieldAlt /> },
  ];

  const languages = [
    { code: "en", name: "English" },
    { code: "es", name: "Español" },
    { code: "fr", name: "Français" },
    { code: "de", name: "Deutsch" },
    { code: "ja", name: "日本語" },
  ];

  const themes = [
    { id: "light", name: "Light", icon: <FaSun /> },
    { id: "dark", name: "Dark", icon: <FaMoon /> },
    { id: "auto", name: "Auto", icon: <FaDesktop /> },
  ];

  const handleNotificationToggle = (id: string) => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id
          ? { ...notification, enabled: !notification.enabled }
          : notification,
      ),
    );
  };

  const handleSecurityToggle = (id: string) => {
    setSecurity(
      security.map((setting) =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting,
      ),
    );
  };

  const handleProfileUpdate = (field: string, value: string) => {
    setProfileData({ ...profileData, [field]: value });
  };

  const handleSaveChanges = () => {
    // In a real app, you would make an API call here
    alert("Settings saved successfully!");
  };

  const handleExportData = () => {
    alert(
      "Data export started. You will receive an email with your data shortly.",
    );
  };

  const handleDeleteAccount = () => {
    if (
      window.confirm(
        "Are you sure you want to delete your account? This action cannot be undone.",
      )
    ) {
      alert(
        "Account deletion requested. You will receive a confirmation email.",
      );
    }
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
            {/* Hero Card */}
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 mb-12">
              {/* Logo */}
              <div className="flex justify-center mb-10">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center shadow-lg animate-float">
                    <FaRobot className="w-14 h-14 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-br from-[#52c41a] to-[#63d42a] rounded-full flex items-center justify-center shadow-lg">
                    <FaCheckCircle className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>

              {/* Main Heading */}
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                  Account{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">
                    Settings
                  </span>
                </h1>
                <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
                  <span className="text-gray-700">Manage Your</span>
                  <div className="flex items-center gap-2">
                    <FaCog className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">
                      Preferences
                    </span>
                    <FaCog className="w-8 h-8 text-[#6d91f4] animate-pulse" />
                  </div>
                </div>

                <div className="max-w-3xl mx-auto">
                  <div className="text-lg md:text-xl text-gray-700 text-center leading-relaxed bg-gradient-to-r from-white via-blue-50/50 to-indigo-50/30 p-8 rounded-2xl border border-gray-200 shadow-sm">
                    Customize your experience and manage your account settings.
                    <span className="font-semibold text-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 to-[#6d91f4]/10 px-2 py-1 rounded ml-2">
                      Personalize
                    </span>
                    your dashboard, configure notifications, and enhance your
                    security.
                  </div>
                </div>
              </div>

              {/* Settings Navigation */}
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

              {/* Settings Content */}
              <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                {/* Profile Settings */}
                {activeTab === "profile" && (
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                        <FaUser className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          Profile Information
                        </h2>
                        <p className="text-gray-600">
                          Update your personal details and bio
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={profileData.name}
                          onChange={(e) =>
                            handleProfileUpdate("name", e.target.value)
                          }
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={profileData.email}
                          onChange={(e) =>
                            handleProfileUpdate("email", e.target.value)
                          }
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={profileData.phone}
                          onChange={(e) =>
                            handleProfileUpdate("phone", e.target.value)
                          }
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Job Title
                        </label>
                        <input
                          type="text"
                          value={profileData.jobTitle}
                          onChange={(e) =>
                            handleProfileUpdate("jobTitle", e.target.value)
                          }
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          value={profileData.company}
                          onChange={(e) =>
                            handleProfileUpdate("company", e.target.value)
                          }
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Location
                        </label>
                        <input
                          type="text"
                          value={profileData.location}
                          onChange={(e) =>
                            handleProfileUpdate("location", e.target.value)
                          }
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="mb-8">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bio
                      </label>
                      <textarea
                        value={profileData.bio}
                        onChange={(e) =>
                          handleProfileUpdate("bio", e.target.value)
                        }
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={handleSaveChanges}
                        className="flex items-center gap-3 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                      >
                        <FaSave className="w-5 h-5" />
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}

                {/* Account Settings */}
                {activeTab === "account" && (
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                        <FaCog className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          Account Settings
                        </h2>
                        <p className="text-gray-600">
                          Manage your account preferences
                        </p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-white/50 p-6 rounded-xl border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-3">
                          <FaGlobe className="w-5 h-5 text-[#5d81e4]" />
                          Language & Region
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Language
                            </label>
                            <select
                              value={language}
                              onChange={(e) => setLanguage(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                            >
                              {languages.map((lang) => (
                                <option key={lang.code} value={lang.code}>
                                  {lang.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Time Zone
                            </label>
                            <select className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all">
                              <option>UTC-08:00 Pacific Time</option>
                              <option>UTC-05:00 Eastern Time</option>
                              <option>UTC+00:00 GMT</option>
                              <option>UTC+05:30 India</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white/50 p-6 rounded-xl border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-3">
                          <FaSync className="w-5 h-5 text-[#5d81e4]" />
                          Subscription
                        </h3>
                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-xl border border-[#5d81e4]/20">
                          <div>
                            <h4 className="font-bold text-gray-900">
                              Professional Plan
                            </h4>
                            <p className="text-gray-600 text-sm">
                              Renews on Jan 15, 2024
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-gray-900">
                              $19.99/month
                            </div>
                            <button className="text-[#5d81e4] hover:text-[#4a6fd8] text-sm font-medium">
                              Manage Subscription →
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white/50 p-6 rounded-xl border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-3">
                          <FaTrash className="w-5 h-5 text-[#5d81e4]" />
                          Danger Zone
                        </h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-xl">
                            <div>
                              <h4 className="font-bold text-red-700">
                                Delete Account
                              </h4>
                              <p className="text-red-600 text-sm">
                                Permanently delete your account and all data
                              </p>
                            </div>
                            <button
                              onClick={() => setShowDeleteAccount(true)}
                              className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
                            >
                              Delete Account
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notification Settings */}
                {activeTab === "notifications" && (
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                        <FaBell className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          Notification Settings
                        </h2>
                        <p className="text-gray-600">
                          Choose how you want to be notified
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-gray-200 hover:border-[#5d81e4]/30 transition-colors"
                        >
                          <div>
                            <h3 className="font-medium text-gray-900">
                              {notification.label}
                            </h3>
                            <p className="text-gray-600 text-sm">
                              {notification.description}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              handleNotificationToggle(notification.id)
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notification.enabled ? "bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]" : "bg-gray-200"}`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notification.enabled ? "translate-x-6" : "translate-x-1"}`}
                            />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 p-6 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-xl border border-[#5d81e4]/20">
                      <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-3">
                        <FaEnvelope className="w-5 h-5 text-[#5d81e4]" />
                        Email Preferences
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        You will receive notifications at:{" "}
                        <span className="font-medium">{profileData.email}</span>
                      </p>
                      <button className="text-[#5d81e4] hover:text-[#4a6fd8] text-sm font-medium">
                        Update email address →
                      </button>
                    </div>
                  </div>
                )}

                {/* Security Settings */}
                {activeTab === "security" && (
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                        <FaLock className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          Security Settings
                        </h2>
                        <p className="text-gray-600">
                          Enhance your account security
                        </p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-white/50 p-6 rounded-xl border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-6">
                          Password
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Current Password
                            </label>
                            <div className="relative">
                              <input
                                type={showPassword ? "text" : "password"}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all pr-12"
                                placeholder="Enter current password"
                              />
                              <button
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                              >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                              </button>
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              New Password
                            </label>
                            <input
                              type="password"
                              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                              placeholder="Enter new password"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Confirm New Password
                            </label>
                            <input
                              type="password"
                              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                              placeholder="Confirm new password"
                            />
                          </div>
                          <button className="w-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-[1.02]">
                            Update Password
                          </button>
                        </div>
                      </div>

                      <div className="bg-white/50 p-6 rounded-xl border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-6">
                          Security Features
                        </h3>
                        <div className="space-y-4">
                          {security.map((setting) => (
                            <div
                              key={setting.id}
                              className="flex items-center justify-between p-4 bg-gradient-to-r from-white via-blue-50/20 to-indigo-50/10 rounded-xl border border-gray-200"
                            >
                              <div>
                                <h3 className="font-medium text-gray-900">
                                  {setting.label}
                                </h3>
                                <p className="text-gray-600 text-sm">
                                  {setting.description}
                                </p>
                              </div>
                              <button
                                onClick={() => handleSecurityToggle(setting.id)}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${setting.enabled ? "bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]" : "bg-gray-200"}`}
                              >
                                <span
                                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${setting.enabled ? "translate-x-6" : "translate-x-1"}`}
                                />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Appearance Settings */}
                {activeTab === "appearance" && (
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                        <FaPalette className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          Appearance
                        </h2>
                        <p className="text-gray-600">
                          Customize how the app looks
                        </p>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                          Theme
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {themes.map((themeOption) => (
                            <button
                              key={themeOption.id}
                              onClick={() => setTheme(themeOption.id)}
                              className={`p-6 rounded-xl border-2 transition-all ${
                                theme === themeOption.id
                                  ? "border-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10"
                                  : "border-gray-200 hover:border-[#5d81e4]/50"
                              }`}
                            >
                              <div className="flex flex-col items-center">
                                <div
                                  className={`w-12 h-12 rounded-full mb-4 flex items-center justify-center ${
                                    theme === themeOption.id
                                      ? "bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white"
                                      : "bg-gray-100 text-gray-600"
                                  }`}
                                >
                                  {themeOption.icon}
                                </div>
                                <span className="font-medium text-gray-900">
                                  {themeOption.name}
                                </span>
                                {theme === themeOption.id && (
                                  <span className="mt-2 text-sm text-[#5d81e4] font-medium">
                                    Active
                                  </span>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                          Accent Color
                        </h3>
                        <div className="flex flex-wrap gap-3">
                          {[
                            "#5d81e4",
                            "#52c41a",
                            "#ff6b6b",
                            "#9b59b6",
                            "#f39c12",
                          ].map((color) => (
                            <button
                              key={color}
                              className="w-12 h-12 rounded-full border-4 border-white shadow-lg"
                              style={{ backgroundColor: color }}
                              title={`Color: ${color}`}
                            />
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                          Font Size
                        </h3>
                        <div className="flex items-center justify-between max-w-md">
                          <span className="text-sm text-gray-600">Small</span>
                          <div className="flex-1 mx-4">
                            <input
                              type="range"
                              min="12"
                              max="20"
                              defaultValue="16"
                              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                          </div>
                          <span className="text-sm text-gray-600">Large</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Data & Privacy Settings */}
                {activeTab === "data" && (
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center">
                        <FaShieldAlt className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          Data & Privacy
                        </h2>
                        <p className="text-gray-600">
                          Manage your data and privacy settings
                        </p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-white/50 p-6 rounded-xl border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-3">
                          <FaFileExport className="w-5 h-5 text-[#5d81e4]" />
                          Data Export
                        </h3>
                        <p className="text-gray-600 mb-4">
                          Download a copy of your personal data, including
                          resumes, analysis results, and account information.
                        </p>
                        <button
                          onClick={() => setShowExportData(true)}
                          className="flex items-center gap-3 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
                        >
                          <FaDownload className="w-5 h-5" />
                          Export My Data
                        </button>
                      </div>

                      <div className="bg-white/50 p-6 rounded-xl border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-3">
                          <FaTrash className="w-5 h-5 text-[#5d81e4]" />
                          Data Deletion
                        </h3>
                        <div className="space-y-4">
                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                            <div className="flex items-start gap-3">
                              <FaExclamationTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                              <div>
                                <h4 className="font-bold text-yellow-800">
                                  Delete Analysis History
                                </h4>
                                <p className="text-yellow-700 text-sm mt-1">
                                  This will permanently delete your resume
                                  analysis history. This action cannot be
                                  undone.
                                </p>
                                <button className="mt-3 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white text-sm font-medium rounded-lg transition-colors">
                                  Delete Analysis History
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white/50 p-6 rounded-xl border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-3">
                          <FaQuestionCircle className="w-5 h-5 text-[#5d81e4]" />
                          Privacy Settings
                        </h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-white via-blue-50/20 to-indigo-50/10 rounded-xl border border-gray-200">
                            <div>
                              <h4 className="font-medium text-gray-900">
                                Share Anonymous Usage Data
                              </h4>
                              <p className="text-gray-600 text-sm">
                                Help us improve by sharing anonymous usage data
                              </p>
                            </div>
                            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]">
                              <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Help Section */}
            <div className="mt-12 text-center">
              <div className="bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 p-8 rounded-2xl border border-[#5d81e4]/20">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Need Help?
                </h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Our support team is here to help you with any questions about
                  your settings.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => setShowContactSupport(true)}
                    className="group bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3"
                  >
                    <FaQuestionCircle className="w-5 h-5" />
                    Contact Support
                    <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={() => setShowHelpCenter(true)}
                    className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 text-gray-900 border-2 border-gray-300 hover:border-[#5d81e4] px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3"
                  >
                    <FaQuestionCircle className="w-5 h-5 text-[#5d81e4]" />
                    View Help Center
                  </button>
                </div>
              </div>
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
          select:focus,
          textarea:focus {
            outline: none;
            box-shadow: 0 0 0 2px rgba(93, 129, 228, 0.2);
          }
        `}</style>
      </div>
      <Footer />

      {showContactSupport && (
        <ContactSupportModal
          isOpen={showContactSupport}
          onClose={() => setShowContactSupport(false)}
        />
      )}

      {showHelpCenter && (
        <ViewHelpCenterModal
          isOpen={showHelpCenter}
          onClose={() => setShowHelpCenter(false)}
        />
      )}

      {showDeleteAccount && (
        <DeleteAccountModal
          isOpen={showDeleteAccount}
          onClose={() => setShowDeleteAccount(false)}
        />
      )}

      {showExportData && (
        <ExportMyDataModal
          isOpen={showExportData}
          onClose={() => setShowExportData(false)}
        />
      )}
    </>
  );
}
