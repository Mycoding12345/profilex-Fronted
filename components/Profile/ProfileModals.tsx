"use client";

import { useState } from 'react';
import { 
  FaTimes,
  FaUpload,
  FaDownload,
  FaFilePdf,
  FaFileWord,
  FaFileImage,
  FaLink,
  FaCopy,
  FaCheck,
  FaGlobe,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCalendar,
  FaMapMarker,
  FaBriefcase,
  FaGraduationCap,
  FaPlus,
  FaTrash,
  FaStar,
  FaShare,
  FaCloudUploadAlt,
  FaCertificate,
  FaAward,
  FaBook,
  FaCode,
  FaUserTie,
  FaRegLightbulb,
  FaLanguage,
  FaTools,
  FaCogs,
  FaBullseye,
  FaMagic,
  FaExclamationTriangle,
  FaCheckCircle,
  FaLightbulb,
  FaChartBar,
  FaBell,
  FaPalette,
  FaRobot,
  FaUsers,
  FaChartLine,
  FaArrowUp
} from 'react-icons/fa';

// Types
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'upload' | 'export' | 'share' | 'addSkill' | 'addExperience' | 'addEducation' | 'addAchievement';
  onSubmit?: (data: any) => void;
}

interface ResumeData {
  file: File | null;
  title: string;
  isPublic: boolean;
}

interface ExportData {
  format: 'pdf' | 'docx' | 'json';
  includeResumes: boolean;
  includeProfile: boolean;
  includeSkills: boolean;
  includeExperience: boolean;
}

// Upload Resume Modal
export const UploadResumeModal = ({ isOpen, onClose, onSubmit }: ModalProps) => {
  const [resumeData, setResumeData] = useState<ResumeData>({
    file: null,
    title: '',
    isPublic: false
  });
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setResumeData({ ...resumeData, file, title: file.name.replace(/\.[^/.]+$/, "") });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setResumeData({ ...resumeData, file, title: file.name.replace(/\.[^/.]+$/, "") });
    }
  };

  const handleSubmit = () => {
    if (resumeData.file && resumeData.title) {
      onSubmit?.(resumeData);
      onClose();
    }
  };
  

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Background backdrop with blur */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        {/* Modal Container */}
        <div className="relative inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Upload Resume</h3>
              <p className="text-gray-600 mt-2">Upload your resume for AI analysis and scoring</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
            >
              <FaTimes className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* File Upload Area */}
            <div
              className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 ${
                dragActive 
                  ? 'border-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/5 via-[#6d91f4]/5 to-[#7da1ff]/5' 
                  : 'border-gray-300 hover:border-[#5d81e4] hover:bg-gradient-to-r from-white via-blue-50/20 to-indigo-50/10'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mx-auto mb-6">
                <FaCloudUploadAlt className="w-10 h-10 text-[#5d81e4]" />
              </div>
              
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileChange}
              />
              
              <label htmlFor="file-upload" className="cursor-pointer block">
                <p className="text-lg font-medium text-gray-900">
                  {resumeData.file ? resumeData.file.name : 'Drop your resume here or click to browse'}
                </p>
                <p className="text-gray-600 mt-3">Supports PDF, DOC, DOCX, TXT (Max 5MB)</p>
                <div className="mt-6">
                  <span className="inline-flex items-center gap-2 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white px-6 py-3 rounded-xl font-medium hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] transition-all duration-300">
                    <FaUpload className="w-5 h-5" />
                    Browse Files
                  </span>
                </div>
              </label>
              
              {resumeData.file && (
                <div className="mt-8 p-4 bg-gradient-to-r from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
                        <FaFilePdf className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{resumeData.file.name}</p>
                        <p className="text-sm text-gray-600">
                          {(resumeData.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setResumeData({ ...resumeData, file: null })}
                      className="p-3 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <FaTrash className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Resume Title */}
            <div className="mt-8">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Resume Title
              </label>
              <input
                type="text"
                value={resumeData.title}
                onChange={(e) => setResumeData({ ...resumeData, title: e.target.value })}
                placeholder="e.g., Software Engineer Resume 2024"
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
              />
            </div>

            {/* Privacy Settings */}
            <div className="mt-8">
              <label className="flex items-center justify-between cursor-pointer p-4 rounded-xl hover:bg-white/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${resumeData.isPublic ? 'bg-green-100' : 'bg-gray-100'}`}>
                    {resumeData.isPublic ? (
                      <FaGlobe className="w-6 h-6 text-green-600" />
                    ) : (
                      <FaLock className="w-6 h-6 text-gray-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {resumeData.isPublic ? 'Public Resume' : 'Private Resume'}
                    </p>
                    <p className="text-sm text-gray-600">
                      {resumeData.isPublic 
                        ? 'Anyone with the link can view this resume'
                        : 'Only you can view this resume'}
                    </p>
                  </div>
                </div>
                <div className="relative inline-block w-14 h-7">
                  <input
                    type="checkbox"
                    checked={resumeData.isPublic}
                    onChange={(e) => setResumeData({ ...resumeData, isPublic: e.target.checked })}
                    className="sr-only"
                  />
                  <div className={`block w-14 h-7 rounded-full transition-all duration-300 ${
                    resumeData.isPublic ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]' : 'bg-gray-300'
                  }`} />
                  <div className={`absolute left-1 top-1 w-5 h-5 rounded-full bg-white shadow-lg transition-transform duration-300 ${
                    resumeData.isPublic ? 'transform translate-x-7' : ''
                  }`} />
                </div>
              </label>
            </div>

            {/* Format Options */}
            <div className="mt-8">
              <p className="text-sm font-medium text-gray-900 mb-4">Upload as:</p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { format: 'PDF', icon: FaFilePdf, color: 'from-red-500 to-red-600', bg: 'bg-red-100' },
                  { format: 'DOCX', icon: FaFileWord, color: 'from-blue-500 to-blue-600', bg: 'bg-blue-100' },
                  { format: 'Image', icon: FaFileImage, color: 'from-green-500 to-green-600', bg: 'bg-green-100' }
                ].map((item) => (
                  <button
                    key={item.format}
                    className={`p-5 rounded-xl border-2 border-gray-200 hover:border-[#5d81e4] hover:shadow-lg transition-all duration-300 ${item.bg}`}
                  >
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${item.color} flex items-center justify-center mx-auto mb-3`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-900">{item.format}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!resumeData.file || !resumeData.title}
              className={`px-8 py-3 rounded-xl font-medium text-white transition-all duration-300 ${
                resumeData.file && resumeData.title
                  ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Upload & Analyze
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Export Profile Modal
export const ExportProfileModal = ({ isOpen, onClose, onSubmit }: ModalProps) => {
  const [exportData, setExportData] = useState<ExportData>({
    format: 'pdf',
    includeResumes: true,
    includeProfile: true,
    includeSkills: true,
    includeExperience: true
  });

  const handleSubmit = () => {
    onSubmit?.(exportData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Export Profile</h3>
              <p className="text-gray-600 mt-2">Choose what to include in your export</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
            >
              <FaTimes className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Format Selection */}
            <div className="mb-8">
              <p className="text-sm font-medium text-gray-900 mb-4">Export Format</p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { format: 'PDF', icon: FaFilePdf, desc: 'Best for printing' },
                  { format: 'DOCX', icon: FaFileWord, desc: 'Editable format' },
                  { format: 'JSON', icon: FaFileWord, desc: 'For developers' }
                ].map((item) => (
                  <button
                    key={item.format}
                    onClick={() => setExportData({ ...exportData, format: item.format.toLowerCase() as any })}
                    className={`p-5 rounded-xl border-2 transition-all duration-300 ${
                      exportData.format === item.format.toLowerCase()
                        ? 'border-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/5 via-[#6d91f4]/5 to-[#7da1ff]/5'
                        : 'border-gray-200 hover:border-[#5d81e4] hover:bg-gradient-to-r from-white via-blue-50/20 to-indigo-50/10'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                      exportData.format === item.format.toLowerCase()
                        ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]'
                        : 'bg-gray-100'
                    }`}>
                      <item.icon className={`w-6 h-6 ${
                        exportData.format === item.format.toLowerCase() ? 'text-white' : 'text-gray-500'
                      }`} />
                    </div>
                    <span className={`text-sm font-medium ${
                      exportData.format === item.format.toLowerCase() ? 'text-[#5d81e4]' : 'text-gray-900'
                    }`}>
                      {item.format}
                    </span>
                    <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Content Selection */}
            <div className="mb-8">
              <p className="text-sm font-medium text-gray-900 mb-4">Include Sections</p>
              <div className="space-y-4">
                {[
                  { id: 'profile', label: 'Profile Information', icon: FaBriefcase, checked: exportData.includeProfile },
                  { id: 'skills', label: 'Skills & Expertise', icon: FaStar, checked: exportData.includeSkills },
                  { id: 'experience', label: 'Work Experience', icon: FaBriefcase, checked: exportData.includeExperience },
                  { id: 'resumes', label: 'Resume Files', icon: FaFilePdf, checked: exportData.includeResumes }
                ].map((item) => (
                  <label key={item.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/30 cursor-pointer transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-[#5d81e4]" />
                      </div>
                      <div>
                        <span className="font-medium text-gray-900">{item.label}</span>
                      </div>
                    </div>
                    <div className="relative inline-block w-12 h-6">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={(e) => setExportData({ ...exportData, [`include${item.label.split(' ')[0]}` as any]: e.target.checked })}
                        className="sr-only"
                      />
                      <div className={`block w-12 h-6 rounded-full transition-all duration-300 ${
                        item.checked 
                          ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]'
                          : 'bg-gray-300'
                      }`} />
                      <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${
                        item.checked ? 'transform translate-x-6' : ''
                      }`} />
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="p-5 bg-gradient-to-r from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
              <p className="text-sm font-medium text-gray-900 mb-3">Export Preview</p>
              <div className="text-sm text-gray-700">
                {exportData.format.toUpperCase()} file containing: {
                  [
                    exportData.includeProfile && 'Profile',
                    exportData.includeSkills && 'Skills',
                    exportData.includeExperience && 'Experience',
                    exportData.includeResumes && 'Resumes'
                  ].filter(Boolean).join(', ')
                }
              </div>
              <div className="mt-3 text-xs text-gray-600">
                Estimated file size: ~2-5 MB
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-8 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Export Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Share Profile Modal
export const ShareProfileModal = ({ isOpen, onClose }: ModalProps) => {
  const [copied, setCopied] = useState(false);
  const [showPrivate, setShowPrivate] = useState(false);
  const [shareSettings, setShareSettings] = useState({
    allowComments: true,
    showContactInfo: true,
    showResumeScores: false,
    expiration: '30'
  });

  const profileUrl = 'https://profilex.com/u/john-doe';
  const privateUrl = 'https://profilex.com/u/john-doe/private-abc123';

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Share Profile</h3>
              <p className="text-gray-600 mt-2">Share your profile with recruiters and colleagues</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
            >
              <FaTimes className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Public URL */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Public Profile URL
              </label>
              <div className="flex gap-3">
                <div className="flex-1 p-4 bg-gradient-to-r from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3">
                    <FaGlobe className="w-5 h-5 text-[#5d81e4]" />
                    <span className="text-gray-900 font-medium">{profileUrl}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(profileUrl)}
                  className="px-6 py-4 rounded-xl bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white font-medium hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  {copied ? <FaCheck className="w-5 h-5" /> : <FaCopy className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                Anyone with this link can view your public profile
              </p>
            </div>

            {/* Private URL Toggle */}
            <div className="mb-8">
              <label className="flex items-center justify-between cursor-pointer p-4 rounded-xl hover:bg-white/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                    {showPrivate ? <FaEye className="w-5 h-5 text-[#5d81e4]" /> : <FaEyeSlash className="w-5 h-5 text-gray-600" />}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Show Private Link</p>
                    <p className="text-sm text-gray-600">Generate a private, expiring link</p>
                  </div>
                </div>
                <div className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={showPrivate}
                    onChange={(e) => setShowPrivate(e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`block w-12 h-6 rounded-full transition-all duration-300 ${
                    showPrivate 
                      ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]'
                      : 'bg-gray-300'
                  }`} />
                  <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${
                    showPrivate ? 'transform translate-x-6' : ''
                  }`} />
                </div>
              </label>
            </div>

            {/* Private URL (Conditional) */}
            {showPrivate && (
              <div className="mb-8 p-5 bg-gradient-to-r from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Private Share URL
                </label>
                <div className="flex gap-3 mb-3">
                  <div className="flex-1 p-4 bg-white/50 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-3">
                      <FaLock className="w-5 h-5 text-gray-600" />
                      <span className="text-gray-900 font-medium">{privateUrl}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(privateUrl)}
                    className="px-6 py-4 rounded-xl bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white font-medium hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                  >
                    {copied ? <FaCheck className="w-5 h-5" /> : <FaCopy className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-sm text-gray-600">
                  Private link expires in {shareSettings.expiration} days • Only people with this link can view
                </p>
              </div>
            )}

            {/* Share Settings */}
            <div className="mb-8">
              <p className="text-sm font-medium text-gray-900 mb-4">Share Settings</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { id: 'comments', label: 'Allow comments', checked: shareSettings.allowComments },
                  { id: 'contact', label: 'Show contact info', checked: shareSettings.showContactInfo },
                  { id: 'scores', label: 'Show scores', checked: shareSettings.showResumeScores },
                  { id: 'expiration', label: 'Expire in 30 days', checked: true }
                ].map((item) => (
                  <label key={item.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/30 cursor-pointer transition-colors">
                    <span className="font-medium text-gray-900">{item.label}</span>
                    <div className="relative inline-block w-12 h-6">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={(e) => setShareSettings({ ...shareSettings, [item.id]: e.target.checked })}
                        className="sr-only"
                      />
                      <div className={`block w-12 h-6 rounded-full transition-all duration-300 ${
                        item.checked 
                          ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]'
                          : 'bg-gray-300'
                      }`} />
                      <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${
                        item.checked ? 'transform translate-x-6' : ''
                      }`} />
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Share Options */}
            <div>
              <p className="text-sm font-medium text-gray-900 mb-4">Share via</p>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { name: 'LinkedIn', color: 'from-[#0077b5] to-[#00a0dc]', icon: FaShare },
                  { name: 'Email', color: 'from-gray-800 to-gray-900', icon: FaShare },
                  { name: 'Twitter', color: 'from-[#1da1f2] to-[#1d9bf0]', icon: FaShare },
                  { name: 'Copy', color: 'from-gray-100 to-gray-200 text-gray-900', icon: FaCopy }
                ].map((platform) => (
                  <button
                    key={platform.name}
                    className={`p-4 rounded-xl font-medium transition-all duration-300 hover:shadow-lg transform hover:scale-105 bg-gradient-to-r ${platform.color} text-white`}
                  >
                    <platform.icon className="w-5 h-5 mx-auto mb-2" />
                    <span className="text-xs">{platform.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Close
            </button>
            <button className="px-8 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              Generate New Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Modal Manager Component
// Replace the entire ProfileModals component with this:
export const ProfileModals = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const openModal = (modal: string) => setActiveModal(modal);
  const closeModal = () => setActiveModal(null);

  const handleUploadSubmit = (data: any) => {
    console.log('Uploading resume:', data);
    // Add your upload logic here
    closeModal();
  };

  const handleExportSubmit = (data: any) => {
    console.log('Exporting profile:', data);
    // Add your export logic here
    closeModal();
  };

  const handleSubmit = (data: any) => {
    console.log('Form submitted:', data);
    // Add your submit logic here
    closeModal();
  };

  return (
    <>
      {/* Quick Action Buttons - Floating at bottom right */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-40">
        <button
          onClick={() => openModal('upload')}
          className="flex items-center gap-3 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white px-6 py-4 rounded-2xl font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 group"
        >
          <FaUpload className="w-6 h-6 group-hover:animate-bounce" />
          <span className="hidden md:inline">Upload Resume</span>
        </button>
        <button
          onClick={() => openModal('export')}
          className="flex items-center gap-3 bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a] hover:from-[#63d42a] hover:via-[#52c41a] hover:to-[#41b30a] text-white px-6 py-4 rounded-2xl font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 group"
        >
          <FaDownload className="w-6 h-6 group-hover:animate-bounce" />
          <span className="hidden md:inline">Export Profile</span>
        </button>
        <button
          onClick={() => openModal('share')}
          className="flex items-center gap-3 bg-gradient-to-r from-[#9b59b6] via-[#a96bc1] to-[#b77dcc] hover:from-[#a96bc1] hover:via-[#9b59b6] hover:to-[#8d47a9] text-white px-6 py-4 rounded-2xl font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 group"
        >
          <FaShare className="w-6 h-6 group-hover:animate-bounce" />
          <span className="hidden md:inline">Share Profile</span>
        </button>
        <button
          onClick={() => openModal('addSkill')}
          className="flex items-center gap-3 bg-gradient-to-r from-[#9b59b6] via-[#a96bc1] to-[#b77dcc] hover:from-[#a96bc1] hover:via-[#9b59b6] hover:to-[#8d47a9] text-white px-6 py-4 rounded-2xl font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 group"
        >
          <FaStar className="w-6 h-6 group-hover:animate-bounce" />
          <span className="hidden md:inline">Add Skill</span>
        </button>
        <button
          onClick={() => openModal('addExperience')}
          className="flex items-center gap-3 bg-gradient-to-r from-[#e74c3c] via-[#f39c12] to-[#f1c40f] hover:from-[#f39c12] hover:via-[#e74c3c] hover:to-[#c0392b] text-white px-6 py-4 rounded-2xl font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 group"
        >
          <FaBriefcase className="w-6 h-6 group-hover:animate-bounce" />
          <span className="hidden md:inline">Add Experience</span>
        </button>
      </div>

      {/* Modals */}
      <UploadResumeModal
        isOpen={activeModal === 'upload'}
        onClose={closeModal}
        type="upload"
        onSubmit={handleUploadSubmit}
      />
      <ExportProfileModal
        isOpen={activeModal === 'export'}
        onClose={closeModal}
        type="export"
        onSubmit={handleExportSubmit}
      />
      <ShareProfileModal
        isOpen={activeModal === 'share'}
        onClose={closeModal}
        type="share"
      />
      <AddSkillModal
        isOpen={activeModal === 'addSkill'}
        onClose={closeModal}
        type="addSkill"
        onSubmit={handleSubmit}
      />
      <AddExperienceModal
        isOpen={activeModal === 'addExperience'}
        onClose={closeModal}
        type="addExperience"
        onSubmit={handleSubmit}
      />
      <AddEducationModal
        isOpen={activeModal === 'addEducation'}
        onClose={closeModal}
        type="addEducation"
        onSubmit={handleSubmit}
      />
      <AddAchievementModal
        isOpen={activeModal === 'addAchievement'}
        onClose={closeModal}
        type="addAchievement"
        onSubmit={handleSubmit}
      />
    </>
  );
};

// Add Skill Modal
export const AddSkillModal = ({ isOpen, onClose, onSubmit }: ModalProps) => {
  const [skillData, setSkillData] = useState({
    name: '',
    category: 'Technical',
    level: 3,
    description: ''
  });

  const [customCategory, setCustomCategory] = useState('');

  // Add categories array here
  const categories = [
    { id: 'Technical', label: 'Technical', icon: FaCode },
    { id: 'Soft', label: 'Soft Skills', icon: FaUserTie },
    { id: 'Language', label: 'Languages', icon: FaCode },
    { id: 'Tools', label: 'Tools', icon: FaCode },
    { id: 'Other', label: 'Other', icon: FaCode }
  ];

  const skillLevels = [
    { level: 1, label: 'Beginner', color: 'from-gray-400 to-gray-500' },
    { level: 2, label: 'Basic', color: 'from-blue-400 to-blue-500' },
    { level: 3, label: 'Intermediate', color: 'from-[#5d81e4] to-[#6d91f4]' },
    { level: 4, label: 'Advanced', color: 'from-purple-500 to-purple-600' },
    { level: 5, label: 'Expert', color: 'from-[#52c41a] to-[#63d42a]' }
  ];

  // Fix: This should be inside the component
  const handleSubmit = () => {
    if (skillData.name.trim()) {
      const finalData = {
        ...skillData,
        category: skillData.category === 'Other' ? customCategory : skillData.category
      };
      onSubmit?.(finalData);
      onClose(); // Use onClose prop instead of closeModal
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Add Skill</h3>
              <p className="text-gray-600 mt-2">Add a new skill to your profile</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
            >
              <FaTimes className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Skill Name */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Skill Name *
              </label>
              <input
                type="text"
                value={skillData.name}
                onChange={(e) => setSkillData({ ...skillData, name: e.target.value })}
                placeholder="e.g., React.js, Project Management, Python"
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
              />
            </div>

            {/* Skill Category */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Category
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSkillData({ ...skillData, category: cat.id })}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        skillData.category === cat.id
                          ? 'border-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10'
                          : 'border-gray-200 hover:border-[#5d81e4] hover:bg-gradient-to-r from-white via-blue-50/20 to-indigo-50/10'
                      }`}
                    >
                      <Icon className={`w-6 h-6 mx-auto mb-2 ${
                        skillData.category === cat.id ? 'text-[#5d81e4]' : 'text-gray-600'
                      }`} />
                      <span className={`text-sm font-medium ${
                        skillData.category === cat.id ? 'text-[#5d81e4]' : 'text-gray-900'
                      }`}>
                        {cat.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              
              {skillData.category === 'Other' && (
                <div className="mt-4">
                  <input
                    type="text"
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    placeholder="Enter custom category"
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                  />
                </div>
              )}
            </div>

            {/* Skill Level */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Proficiency Level
              </label>
              <div className="space-y-4">
                <div className="flex gap-2">
                  {skillLevels.map((level) => (
                    <button
                      key={level.level}
                      onClick={() => setSkillData({ ...skillData, level: level.level })}
                      className={`flex-1 p-4 rounded-xl border-2 transition-all duration-300 ${
                        skillData.level === level.level
                          ? 'border-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10'
                          : 'border-gray-200 hover:border-[#5d81e4]'
                      }`}
                    >
                      <div className={`w-10 h-2 rounded-full bg-gradient-to-r ${level.color} mx-auto mb-2`} />
                      <span className={`text-sm font-medium ${
                        skillData.level === level.level ? 'text-[#5d81e4]' : 'text-gray-900'
                      }`}>
                        {level.label}
                      </span>
                    </button>
                  ))}
                </div>
                
                {/* Level Indicator */}
                <div className="p-4 bg-gradient-to-r from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">Current Level:</span>
                    <span className="font-bold text-gray-900">
                      {skillLevels.find(l => l.level === skillData.level)?.label}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        className={`flex-1 h-2 rounded-full ${
                          level <= skillData.level 
                            ? skillLevels.find(l => l.level === skillData.level)?.color.replace('from-', 'bg-gradient-to-r from-')
                            : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Skill Description */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Description (Optional)
              </label>
              <textarea
                value={skillData.description}
                onChange={(e) => setSkillData({ ...skillData, description: e.target.value })}
                rows={3}
                placeholder="Describe your experience with this skill, projects you've used it in, or certifications..."
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
              />
            </div>

            {/* Skill Suggestions */}
            <div className="p-4 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-xl border border-[#5d81e4]/20">
              <div className="flex items-start gap-3">
                <FaRegLightbulb className="w-5 h-5 text-[#5d81e4] mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Skill Suggestions</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Based on your profile, consider adding: <span className="font-medium text-[#5d81e4]">AWS, Docker, Kubernetes, Machine Learning</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit} // Fixed: Use the local handleSubmit function
              disabled={!skillData.name.trim()}
              className={`px-8 py-3 rounded-xl font-medium text-white transition-all duration-300 ${
                skillData.name.trim()
                  ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Add Skill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
// Add Experience Modal
export const AddExperienceModal = ({ isOpen, onClose, onSubmit }: ModalProps) => {
  const [experience, setExperience] = useState({
    company: '',
    role: '',
    startDate: '',
    endDate: '',
    current: false,
    location: '',
    description: '',
    employmentType: 'Full-time'
  });

  const handleSubmit = () => {
    if (experience.company && experience.role && experience.startDate) {
      onSubmit?.(experience);
      onClose();
    }
  };

  const employmentTypes = [
    { id: 'Full-time', label: 'Full-time' },
    { id: 'Part-time', label: 'Part-time' },
    { id: 'Contract', label: 'Contract' },
    { id: 'Internship', label: 'Internship' },
    { id: 'Freelance', label: 'Freelance' }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-3xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Add Experience</h3>
              <p className="text-gray-600 mt-2">Add your work experience</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
            >
              <FaTimes className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Company */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Company *
                </label>
                <input
                  type="text"
                  value={experience.company}
                  onChange={(e) => setExperience({ ...experience, company: e.target.value })}
                  placeholder="e.g., Google, Microsoft"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Role/Position *
                </label>
                <input
                  type="text"
                  value={experience.role}
                  onChange={(e) => setExperience({ ...experience, role: e.target.value })}
                  placeholder="e.g., Senior Software Engineer"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
              </div>

              {/* Employment Type */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Employment Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {employmentTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setExperience({ ...experience, employmentType: type.id })}
                      className={`px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all duration-300 ${
                        experience.employmentType === type.id
                          ? 'border-[#5d81e4] bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white'
                          : 'border-gray-200 text-gray-700 hover:border-[#5d81e4]'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Location
                </label>
                <input
                  type="text"
                  value={experience.location}
                  onChange={(e) => setExperience({ ...experience, location: e.target.value })}
                  placeholder="e.g., San Francisco, CA"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
              </div>

              {/* Start Date */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Start Date *
                </label>
                <div className="relative">
                  <input
                    type="month"
                    value={experience.startDate}
                    onChange={(e) => setExperience({ ...experience, startDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                  />
                  <FaCalendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              {/* End Date */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  End Date
                </label>
                <div className="relative">
                  <input
                    type="month"
                    value={experience.endDate}
                    onChange={(e) => setExperience({ ...experience, endDate: e.target.value })}
                    disabled={experience.current}
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all disabled:bg-gray-100"
                  />
                  <FaCalendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
                <label className="flex items-center gap-3 mt-3 cursor-pointer">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={experience.current}
                      onChange={(e) => setExperience({ ...experience, current: e.target.checked })}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                      experience.current 
                        ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a] border-transparent'
                        : 'border-gray-300'
                    }`}>
                      {experience.current && <FaCheck className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                  <span className="text-sm text-gray-700">I currently work here</span>
                </label>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Description *
              </label>
              <textarea
                value={experience.description}
                onChange={(e) => setExperience({ ...experience, description: e.target.value })}
                rows={4}
                placeholder="Describe your responsibilities, achievements, and key projects..."
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
              />
              <p className="text-sm text-gray-600 mt-2">
                Tip: Use bullet points in your description for better readability
              </p>
            </div>

            {/* Achievement Input */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Key Achievements (Optional)
              </label>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center mt-1">
                      <FaStar className="w-3 h-3 text-[#5d81e4]" />
                    </div>
                    <input
                      type="text"
                      placeholder={`Achievement ${i}...`}
                      className="flex-1 px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                    />
                  </div>
                ))}
              </div>
              <button className="mt-3 flex items-center gap-2 text-[#5d81e4] hover:text-[#4a6fd8] text-sm font-medium">
                <FaPlus className="w-3 h-3" />
                Add another achievement
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!experience.company || !experience.role || !experience.startDate || !experience.description}
              className={`px-8 py-3 rounded-xl font-medium text-white transition-all duration-300 ${
                experience.company && experience.role && experience.startDate && experience.description
                  ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Add Experience
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add Education Modal
export const AddEducationModal = ({ isOpen, onClose, onSubmit }: ModalProps) => {
  const [education, setEducation] = useState({
    institution: '',
    degree: '',
    fieldOfStudy: '',
    startDate: '',
    endDate: '',
    current: false,
    gpa: '',
    description: '',
    location: ''
  });

  const handleSubmit = () => {
    if (education.institution && education.degree && education.startDate) {
      onSubmit?.(education);
      onClose();
    }
  };

  const degreeTypes = [
    { id: 'High School', label: 'High School' },
    { id: 'Associate', label: 'Associate Degree' },
    { id: 'Bachelor', label: 'Bachelor\'s Degree' },
    { id: 'Master', label: 'Master\'s Degree' },
    { id: 'PhD', label: 'Doctorate (PhD)' },
    { id: 'Certificate', label: 'Certificate' }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Add Education</h3>
              <p className="text-gray-600 mt-2">Add your educational background</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
            >
              <FaTimes className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Institution */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Institution *
              </label>
              <input
                type="text"
                value={education.institution}
                onChange={(e) => setEducation({ ...education, institution: e.target.value })}
                placeholder="e.g., Stanford University, MIT"
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
              />
            </div>

            {/* Degree and Field */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Degree *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {degreeTypes.slice(0, 4).map((degree) => (
                    <button
                      key={degree.id}
                      onClick={() => setEducation({ ...education, degree: degree.id })}
                      className={`px-3 py-2 rounded-xl border-2 text-sm font-medium transition-all duration-300 ${
                        education.degree === degree.id
                          ? 'border-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4]'
                          : 'border-gray-200 text-gray-700 hover:border-[#5d81e4]'
                      }`}
                    >
                      {degree.label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {degreeTypes.slice(4).map((degree) => (
                    <button
                      key={degree.id}
                      onClick={() => setEducation({ ...education, degree: degree.id })}
                      className={`px-3 py-2 rounded-xl border-2 text-sm font-medium transition-all duration-300 ${
                        education.degree === degree.id
                          ? 'border-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4]'
                          : 'border-gray-200 text-gray-700 hover:border-[#5d81e4]'
                      }`}
                    >
                      {degree.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Field of Study
                </label>
                <input
                  type="text"
                  value={education.fieldOfStudy}
                  onChange={(e) => setEducation({ ...education, fieldOfStudy: e.target.value })}
                  placeholder="e.g., Computer Science, Business Administration"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
              </div>
            </div>

            {/* Dates and Location */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Start Date *
                </label>
                <div className="relative">
                  <input
                    type="month"
                    value={education.startDate}
                    onChange={(e) => setEducation({ ...education, startDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                  />
                  <FaCalendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  End Date
                </label>
                <div className="relative">
                  <input
                    type="month"
                    value={education.endDate}
                    onChange={(e) => setEducation({ ...education, endDate: e.target.value })}
                    disabled={education.current}
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all disabled:bg-gray-100"
                  />
                  <FaCalendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
                <label className="flex items-center gap-3 mt-3 cursor-pointer">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={education.current}
                      onChange={(e) => setEducation({ ...education, current: e.target.checked })}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                      education.current 
                        ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a] border-transparent'
                        : 'border-gray-300'
                    }`}>
                      {education.current && <FaCheck className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                  <span className="text-sm text-gray-700">Currently attending</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Location
                </label>
                <input
                  type="text"
                  value={education.location}
                  onChange={(e) => setEducation({ ...education, location: e.target.value })}
                  placeholder="e.g., Stanford, CA"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
              </div>
            </div>

            {/* GPA and Description */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  GPA (Optional)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={education.gpa}
                    onChange={(e) => setEducation({ ...education, gpa: e.target.value })}
                    placeholder="e.g., 3.8, 4.0"
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    /4.0
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Honors/Awards
                </label>
                <input
                  type="text"
                  placeholder="e.g., Summa Cum Laude, Dean's List"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Description (Optional)
              </label>
              <textarea
                value={education.description}
                onChange={(e) => setEducation({ ...education, description: e.target.value })}
                rows={3}
                placeholder="Describe your coursework, projects, thesis, or notable achievements..."
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!education.institution || !education.degree || !education.startDate}
              className={`px-8 py-3 rounded-xl font-medium text-white transition-all duration-300 ${
                education.institution && education.degree && education.startDate
                  ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Add Education
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add Achievement Modal
export const AddAchievementModal = ({ isOpen, onClose, onSubmit }: ModalProps) => {
  const [achievement, setAchievement] = useState({
    title: '',
    issuer: '',
    date: '',
    category: 'Certification',
    credentialId: '',
    credentialUrl: '',
    description: '',
    skills: [] as string[]
  });

  const [skillInput, setSkillInput] = useState('');

  const handleSubmit = () => {
    if (achievement.title && achievement.issuer && achievement.date) {
      onSubmit?.(achievement);
      onClose();
    }
  };

  const handleAddSkill = () => {
    if (skillInput.trim() && !achievement.skills.includes(skillInput.trim())) {
      setAchievement({
        ...achievement,
        skills: [...achievement.skills, skillInput.trim()]
      });
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setAchievement({
      ...achievement,
      skills: achievement.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const categories = [
    { id: 'Certification', label: 'Certification', icon: FaCertificate },
    { id: 'Publication', label: 'Publication', icon: FaBook },
    { id: 'Project', label: 'Project', icon: FaCode },
    { id: 'Volunteer', label: 'Volunteer', icon: FaUserTie }
  ];

  const popularSkills = [
    'AWS Certified', 'Google Cloud', 'Azure', 'React', 'Node.js',
    'Python', 'Machine Learning', 'Data Science', 'Project Management'
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Add Achievement</h3>
              <p className="text-gray-600 mt-2">Add your certification, award, or achievement</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
            >
              <FaTimes className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Title and Issuer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Title *
                </label>
                <input
                  type="text"
                  value={achievement.title}
                  onChange={(e) => setAchievement({ ...achievement, title: e.target.value })}
                  placeholder="e.g., AWS Solutions Architect Associate"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Issuer *
                </label>
                <input
                  type="text"
                  value={achievement.issuer}
                  onChange={(e) => setAchievement({ ...achievement, issuer: e.target.value })}
                  placeholder="e.g., Amazon Web Services"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
              </div>
            </div>

            {/* Category and Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Category
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setAchievement({ ...achievement, category: cat.id })}
                        className={`p-4 rounded-xl border-2 flex flex-col items-center transition-all duration-300 ${
                          achievement.category === cat.id
                            ? 'border-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10'
                            : 'border-gray-200 hover:border-[#5d81e4]'
                        }`}
                      >
                        <Icon className={`w-5 h-5 mb-1 ${
                          achievement.category === cat.id ? 'text-[#5d81e4]' : 'text-gray-600'
                        }`} />
                        <span className={`text-xs font-medium ${
                          achievement.category === cat.id ? 'text-[#5d81e4]' : 'text-gray-900'
                        }`}>
                          {cat.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Date Earned *
                </label>
                <div className="relative">
                  <input
                    type="month"
                    value={achievement.date}
                    onChange={(e) => setAchievement({ ...achievement, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
                  />
                  <FaCalendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Credential Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Credential ID (Optional)
                </label>
                <input
                  type="text"
                  value={achievement.credentialId}
                  onChange={(e) => setAchievement({ ...achievement, credentialId: e.target.value })}
                  placeholder="e.g., AWS-123456"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Credential URL (Optional)
                </label>
                <input
                  type="url"
                  value={achievement.credentialUrl}
                  onChange={(e) => setAchievement({ ...achievement, credentialUrl: e.target.value })}
                  placeholder="https://verify.certificate.com/..."
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
              </div>
            </div>

            {/* Skills */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Related Skills
              </label>
              <div className="flex gap-3 mb-3">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                  placeholder="Add a skill..."
                  className="flex-1 px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                />
                <button
                  onClick={handleAddSkill}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white font-medium hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] transition-all duration-300"
                >
                  Add
                </button>
              </div>
              
              {/* Popular Skills */}
              <div className="mb-3">
                <p className="text-sm text-gray-600 mb-2">Popular skills:</p>
                <div className="flex flex-wrap gap-2">
                  {popularSkills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => {
                        if (!achievement.skills.includes(skill)) {
                          setAchievement({ ...achievement, skills: [...achievement.skills, skill] });
                        }
                      }}
                      className="px-3 py-1.5 text-sm bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4] rounded-lg border border-[#5d81e4]/20 hover:from-[#5d81e4]/20 hover:via-[#6d91f4]/20 hover:to-[#7da1ff]/20 transition-all"
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Skills */}
              {achievement.skills.length > 0 && (
                <div>
                  <p className="text-sm text-gray-600 mb-2">Selected skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {achievement.skills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white rounded-lg"
                      >
                        <span className="text-sm">{skill}</span>
                        <button
                          onClick={() => handleRemoveSkill(skill)}
                          className="hover:text-gray-200"
                        >
                          <FaTimes className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Description (Optional)
              </label>
              <textarea
                value={achievement.description}
                onChange={(e) => setAchievement({ ...achievement, description: e.target.value })}
                rows={3}
                placeholder="Describe what you learned, how you earned this, or its significance..."
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
              />
            </div>

            {/* Upload Certificate */}
            <div className="p-4 bg-gradient-to-r from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
              <div className="flex items-center gap-3">
                <FaFilePdf className="w-5 h-5 text-[#5d81e4]" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Upload Certificate</p>
                  <p className="text-sm text-gray-600">Optional: Upload your certificate file</p>
                </div>
                <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4] font-medium hover:from-[#5d81e4]/20 hover:via-[#6d91f4]/20 hover:to-[#7da1ff]/20 transition-all">
                  Upload
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!achievement.title || !achievement.issuer || !achievement.date}
              className={`px-8 py-3 rounded-xl font-medium text-white transition-all duration-300 ${
                achievement.title && achievement.issuer && achievement.date
                  ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Add Achievement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Account Settings Modal
export const AccountSettingsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    twoFactorAuth: true,
    publicProfile: true,
    showResumeScores: false,
    darkMode: false,
    language: 'en',
    autoSave: true
  });

  const handleSave = () => {
    console.log('Settings saved:', settings);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-4xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Account Settings</h3>
              <p className="text-gray-600 mt-2">Manage your account preferences and privacy</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
            >
              <FaTimes className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Notifications */}
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-gray-900 flex items-center gap-3">
                  <FaBell className="w-5 h-5 text-[#5d81e4]" />
                  Notifications
                </h4>
                
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 rounded-xl hover:bg-white/30 cursor-pointer transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                        <FaBell className="w-5 h-5 text-[#5d81e4]" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Email Notifications</p>
                        <p className="text-sm text-gray-600">Receive updates via email</p>
                      </div>
                    </div>
                    <div className="relative inline-block w-12 h-6">
                      <input
                        type="checkbox"
                        checked={settings.emailNotifications}
                        onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                        className="sr-only"
                      />
                      <div className={`block w-12 h-6 rounded-full transition-all duration-300 ${
                        settings.emailNotifications 
                          ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]'
                          : 'bg-gray-300'
                      }`} />
                      <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${
                        settings.emailNotifications ? 'transform translate-x-6' : ''
                      }`} />
                    </div>
                  </label>

                  <label className="flex items-center justify-between p-4 rounded-xl hover:bg-white/30 cursor-pointer transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                        <FaBell className="w-5 h-5 text-[#5d81e4]" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Push Notifications</p>
                        <p className="text-sm text-gray-600">Receive browser notifications</p>
                      </div>
                    </div>
                    <div className="relative inline-block w-12 h-6">
                      <input
                        type="checkbox"
                        checked={settings.pushNotifications}
                        onChange={(e) => setSettings({ ...settings, pushNotifications: e.target.checked })}
                        className="sr-only"
                      />
                      <div className={`block w-12 h-6 rounded-full transition-all duration-300 ${
                        settings.pushNotifications 
                          ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]'
                          : 'bg-gray-300'
                      }`} />
                      <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${
                        settings.pushNotifications ? 'transform translate-x-6' : ''
                      }`} />
                    </div>
                  </label>
                </div>
              </div>

              {/* Privacy & Security */}
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-gray-900 flex items-center gap-3">
                  <FaLock className="w-5 h-5 text-[#5d81e4]" />
                  Privacy & Security
                </h4>
                
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 rounded-xl hover:bg-white/30 cursor-pointer transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                        <FaEye className="w-5 h-5 text-[#5d81e4]" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Public Profile</p>
                        <p className="text-sm text-gray-600">Make profile visible to others</p>
                      </div>
                    </div>
                    <div className="relative inline-block w-12 h-6">
                      <input
                        type="checkbox"
                        checked={settings.publicProfile}
                        onChange={(e) => setSettings({ ...settings, publicProfile: e.target.checked })}
                        className="sr-only"
                      />
                      <div className={`block w-12 h-6 rounded-full transition-all duration-300 ${
                        settings.publicProfile 
                          ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]'
                          : 'bg-gray-300'
                      }`} />
                      <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${
                        settings.publicProfile ? 'transform translate-x-6' : ''
                      }`} />
                    </div>
                  </label>

                  <label className="flex items-center justify-between p-4 rounded-xl hover:bg-white/30 cursor-pointer transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                        <FaLock className="w-5 h-5 text-[#5d81e4]" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                        <p className="text-sm text-gray-600">Extra layer of security</p>
                      </div>
                    </div>
                    <div className="relative inline-block w-12 h-6">
                      <input
                        type="checkbox"
                        checked={settings.twoFactorAuth}
                        onChange={(e) => setSettings({ ...settings, twoFactorAuth: e.target.checked })}
                        className="sr-only"
                      />
                      <div className={`block w-12 h-6 rounded-full transition-all duration-300 ${
                        settings.twoFactorAuth 
                          ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]'
                          : 'bg-gray-300'
                      }`} />
                      <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${
                        settings.twoFactorAuth ? 'transform translate-x-6' : ''
                      }`} />
                    </div>
                  </label>
                </div>
              </div>

              {/* Appearance */}
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-gray-900 flex items-center gap-3">
                  <FaPalette className="w-5 h-5 text-[#5d81e4]" />
                  Appearance
                </h4>
                
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 rounded-xl hover:bg-white/30 cursor-pointer transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-gray-800/10 via-gray-900/10 to-black/10 flex items-center justify-center">
                        <FaPalette className="w-5 h-5 text-gray-800" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Dark Mode</p>
                        <p className="text-sm text-gray-600">Switch to dark theme</p>
                      </div>
                    </div>
                    <div className="relative inline-block w-12 h-6">
                      <input
                        type="checkbox"
                        checked={settings.darkMode}
                        onChange={(e) => setSettings({ ...settings, darkMode: e.target.checked })}
                        className="sr-only"
                      />
                      <div className={`block w-12 h-6 rounded-full transition-all duration-300 ${
                        settings.darkMode 
                          ? 'bg-gradient-to-r from-gray-800 via-gray-900 to-black'
                          : 'bg-gray-300'
                      }`} />
                      <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${
                        settings.darkMode ? 'transform translate-x-6' : ''
                      }`} />
                    </div>
                  </label>

                  <div className="p-4 rounded-xl hover:bg-white/30 transition-colors">
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      Language
                    </label>
                    <select
                      value={settings.language}
                      onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="zh">Chinese</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Data & Storage */}
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-gray-900 flex items-center gap-3">
                  <FaDownload className="w-5 h-5 text-[#5d81e4]" />
                  Data & Storage
                </h4>
                
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 rounded-xl hover:bg-white/30 cursor-pointer transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                        <FaDownload className="w-5 h-5 text-[#5d81e4]" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Auto-Save Changes</p>
                        <p className="text-sm text-gray-600">Automatically save your work</p>
                      </div>
                    </div>
                    <div className="relative inline-block w-12 h-6">
                      <input
                        type="checkbox"
                        checked={settings.autoSave}
                        onChange={(e) => setSettings({ ...settings, autoSave: e.target.checked })}
                        className="sr-only"
                      />
                      <div className={`block w-12 h-6 rounded-full transition-all duration-300 ${
                        settings.autoSave 
                          ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]'
                          : 'bg-gray-300'
                      }`} />
                      <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${
                        settings.autoSave ? 'transform translate-x-6' : ''
                      }`} />
                    </div>
                  </label>

                  <div className="p-4 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-xl border border-[#5d81e4]/20">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-gray-900">Storage Used</p>
                      <p className="text-sm font-bold text-gray-900">1.2 GB / 5 GB</p>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]"
                        style={{ width: '24%' }}
                      />
                    </div>
                    <p className="text-xs text-gray-600 mt-2">24% of storage used</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-red-100/50 rounded-xl border border-red-200">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-3">
                <FaExclamationTriangle className="w-5 h-5 text-red-600" />
                Danger Zone
              </h4>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-6 py-3 rounded-xl font-medium text-red-700 bg-white border border-red-300 hover:bg-red-50 transition-all duration-300">
                  Delete Account
                </button>
                <button className="px-6 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transition-all duration-300">
                  Export All Data
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-8 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// View All Recommendations Modal
export const ViewAllRecommendationsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('priority');
  // First, define a proper interface for recommendations
interface Recommendation {
  id: number;
  title: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  matchIncrease: number;
  description: string;
  skills: string[];
  resources: string[];
}

const recommendations: Recommendation[] = [
  {
    id: 1,
    title: 'Cloud Architecture',
    category: 'Technical',
    priority: 'High',
    matchIncrease: 35,
    description: 'Based on your experience with AWS, learning cloud architecture patterns will make you stand out for senior roles.',
    skills: ['AWS', 'Azure', 'Google Cloud', 'Microservices'],
    resources: ['AWS Certified Solutions Architect', 'Google Cloud Professional Architect']
  },
    {
      id: 2,
      title: 'DevOps & CI/CD',
      category: 'Technical',
      priority: 'High',
      matchIncrease: 28,
      description: 'Modern development teams expect strong DevOps knowledge for faster deployment cycles.',
      skills: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab CI'],
      resources: ['Docker Certified Associate', 'Kubernetes Fundamentals']
    },
    {
      id: 3,
      title: 'Machine Learning',
      category: 'AI/ML',
      priority: 'Medium',
      matchIncrease: 42,
      description: 'Your background in data analysis combined with ML skills could open AI engineering roles.',
      skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Python'],
      resources: ['TensorFlow Developer Certificate', 'Fast.ai Practical Deep Learning']
    },
    {
      id: 4,
      title: 'Project Management',
      category: 'Soft Skills',
      priority: 'Medium',
      matchIncrease: 25,
      description: 'Transition to leadership roles requires strong project management capabilities.',
      skills: ['Agile', 'Scrum', 'JIRA', 'Team Leadership'],
      resources: ['PMP Certification', 'Scrum Master Certification']
    },
    {
      id: 5,
      title: 'Cybersecurity Fundamentals',
      category: 'Security',
      priority: 'Medium',
      matchIncrease: 30,
      description: 'Essential for any tech role in today\'s security-conscious environment.',
      skills: ['Security Best Practices', 'OWASP', 'Network Security', 'Encryption'],
      resources: ['CompTIA Security+', 'Cybersecurity Fundamentals']
    },
    {
      id: 6,
      title: 'Data Visualization',
      category: 'Data Science',
      priority: 'Low',
      matchIncrease: 18,
      description: 'Enhance your data presentation skills for better stakeholder communication.',
      skills: ['Tableau', 'Power BI', 'D3.js', 'Data Storytelling'],
      resources: ['Tableau Desktop Specialist', 'Power BI Certification']
    }
  ];

  const filteredRecommendations = filter === 'all' 
    ? recommendations 
    : recommendations.filter(rec => rec.category === filter);

 const sortedRecommendations = [...filteredRecommendations].sort((a, b) => {
  if (sortBy === 'priority') {
    const priorityOrder: Record<'High' | 'Medium' | 'Low', number> = { 
      High: 3, 
      Medium: 2, 
      Low: 1 
    };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  }
  return b.matchIncrease - a.matchIncrease;
});

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-6xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Skill Recommendations</h3>
              <p className="text-gray-600 mt-2">Personalized skill suggestions based on your profile and market trends</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
            >
              <FaTimes className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-900 mb-2">Filter by Category</label>
                <div className="flex flex-wrap gap-2">
                  {['all', 'Technical', 'AI/ML', 'Soft Skills', 'Security', 'Data Science'].map((category) => (
                    <button
                      key={category}
                      onClick={() => setFilter(category)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                        filter === category
                          ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {category === 'all' ? 'All Categories' : category}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Sort by</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                >
                  <option value="priority">Priority</option>
                  <option value="matchIncrease">Match Increase</option>
                </select>
              </div>
            </div>

            {/* AI Insights */}
            <div className="mb-8 p-6 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-xl border border-[#5d81e4]/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] flex items-center justify-center flex-shrink-0">
                  <FaRobot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">AI Insights</h4>
                  <p className="text-gray-700">
                    Based on analysis of <span className="font-bold">1,245 similar profiles</span> and current job market trends, 
                    these skills show the highest return on investment for your career growth. 
                    Focus on <span className="font-bold text-[#5d81e4]">Cloud Architecture</span> and <span className="font-bold text-[#5d81e4]">DevOps</span> for immediate impact.
                  </p>
                </div>
              </div>
            </div>

            {/* Recommendations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {sortedRecommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-xl"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-gray-900">{rec.title}</h4>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4]">
                            {rec.category}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            rec.priority === 'High' 
                              ? 'bg-gradient-to-r from-red-100 to-red-200 text-red-700'
                              : rec.priority === 'Medium'
                              ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-700'
                              : 'bg-gradient-to-r from-green-100 to-green-200 text-green-700'
                          }`}>
                            {rec.priority} Priority
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">+{rec.matchIncrease}%</div>
                        <div className="text-sm text-gray-600">Match Rate</div>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-6">{rec.description}</p>

                    <div className="mb-6">
                      <h5 className="font-medium text-gray-900 mb-3">Required Skills</h5>
                      <div className="flex flex-wrap gap-2">
                        {rec.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1.5 text-sm bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4] rounded-lg border border-[#5d81e4]/20"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h5 className="font-medium text-gray-900 mb-3">Learning Resources</h5>
                      <div className="space-y-2">
                        {rec.resources.map((resource, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <FaCheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-700">{resource}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 p-4">
                    <button className="w-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-[1.02]">
                      Add to Learning Plan
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                    <FaArrowUp className="w-6 h-6 text-[#5d81e4]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">+42%</div>
                    <div className="text-gray-600">Average Match Increase</div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                    <FaCalendar className="w-6 h-6 text-[#5d81e4]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">3-6 months</div>
                    <div className="text-gray-600">Estimated Learning Time</div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                    <FaUsers className="w-6 h-6 text-[#5d81e4]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">1.2k</div>
                    <div className="text-gray-600">Profiles Analyzed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Close
            </button>
            <button className="px-8 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              Generate Learning Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// View Detailed Analytics Modal
export const ViewDetailedAnalyticsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [timeRange, setTimeRange] = useState('30d');
  const [chartType, setChartType] = useState('line');

  const analyticsData = {
    profileViews: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      data: [120, 180, 220, 280, 320, 380],
      total: 1245,
      growth: 28
    },
    resumeScores: {
      labels: ['Resume 1', 'Resume 2', 'Resume 3', 'Resume 4'],
      data: [85, 92, 78, 90],
      average: 86.25
    },
    skillMatch: {
      categories: ['Frontend', 'Backend', 'Cloud', 'DevOps', 'AI/ML'],
      data: [95, 88, 76, 82, 91]
    },
    atsCompatibility: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      data: [75, 82, 88, 92],
      current: 92
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-6xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Detailed Analytics</h3>
              <p className="text-gray-600 mt-2">Comprehensive analysis of your profile performance</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
            >
              <FaTimes className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Time Range Selector */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-gray-900">Time Range:</label>
                <div className="flex gap-2">
                  {['7d', '30d', '90d', '1y'].map((range) => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                        timeRange === range
                          ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-gray-900">Chart Type:</label>
                <select
                  value={chartType}
                  onChange={(e) => setChartType(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-900"
                >
                  <option value="line">Line Chart</option>
                  <option value="bar">Bar Chart</option>
                  <option value="area">Area Chart</option>
                </select>
              </div>
            </div>

            {/* Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Profile Views */}
              <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Profile Views</h4>
                    <p className="text-gray-600">Total views over time</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{analyticsData.profileViews.total}</div>
                    <div className="text-sm text-green-600 flex items-center gap-1">
                      <FaArrowUp className="w-4 h-4" />
                      +{analyticsData.profileViews.growth}%
                    </div>
                  </div>
                </div>
                
                {/* Chart Placeholder */}
                <div className="h-48 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <FaChartLine className="w-12 h-12 text-[#5d81e4]/30 mx-auto mb-3" />
                    <p className="text-gray-600">Interactive chart showing {timeRange} profile views</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
                  <span>Peak: 380 views in Jun</span>
                  <span>Average: 250 views/month</span>
                </div>
              </div>

              {/* Resume Scores */}
              <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Resume Scores</h4>
                    <p className="text-gray-600">Performance across all resumes</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{analyticsData.resumeScores.average}%</div>
                    <div className="text-sm text-gray-600">Average Score</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {analyticsData.resumeScores.labels.map((label, index) => (
                    <div key={label}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-700">{label}</span>
                        <span className="font-medium text-gray-900">{analyticsData.resumeScores.data[index]}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${
                            analyticsData.resumeScores.data[index] >= 90 
                              ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]'
                              : 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]'
                          }`}
                          style={{ width: `${analyticsData.resumeScores.data[index]}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skill Match Distribution */}
              <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200 p-6">
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-gray-900">Skill Match Distribution</h4>
                  <p className="text-gray-600">Match rate by category</p>
                </div>
                
                <div className="space-y-4">
                  {analyticsData.skillMatch.categories.map((category, index) => (
                    <div key={category}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-700">{category}</span>
                        <span className="font-medium text-gray-900">{analyticsData.skillMatch.data[index]}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff]"
                          style={{ width: `${analyticsData.skillMatch.data[index]}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ATS Compatibility */}
              <div className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">ATS Compatibility</h4>
                    <p className="text-gray-600">Improvement over time</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">{analyticsData.atsCompatibility.current}%</div>
                    <div className="text-sm text-green-600 flex items-center gap-1">
                      <FaArrowUp className="w-4 h-4" />
                      +17% improvement
                    </div>
                  </div>
                </div>
                
                {/* Chart Placeholder */}
                <div className="h-48 bg-gradient-to-r from-green-50 to-green-100/50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <FaChartBar className="w-12 h-12 text-green-300 mx-auto mb-3" />
                    <p className="text-gray-600">Weekly ATS compatibility score</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Insights & Recommendations */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-xl border border-[#5d81e4]/20">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <FaLightbulb className="w-5 h-5 text-[#5d81e4]" />
                  Key Insights
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <span className="text-gray-700">Profile views increased by 28% in the last 30 days</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <span className="text-gray-700">Your resume scores are consistently above industry average (86%)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaExclamationTriangle className="w-5 h-5 text-yellow-500 mt-0.5" />
                    <span className="text-gray-700">Cloud skills are your biggest growth opportunity</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 bg-gradient-to-r from-green-50 to-green-100/50 rounded-xl border border-green-200">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <FaMagic className="w-5 h-5 text-green-600" />
                  AI Recommendations
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaBullseye className="w-5 h-5 text-green-600 mt-0.5" />
                    <span className="text-gray-700">Focus on improving Cloud Architecture skills for 35% higher match rate</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaBullseye className="w-5 h-5 text-green-600 mt-0.5" />
                    <span className="text-gray-700">Share your profile 2x per week for maximum visibility</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaBullseye className="w-5 h-5 text-green-600 mt-0.5" />
                    <span className="text-gray-700">Update your main resume weekly for better ATS scores</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Export Options */}
            <div className="mt-8 p-6 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Export Analytics</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button className="p-4 rounded-xl bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4] font-medium hover:from-[#5d81e4]/20 hover:via-[#6d91f4]/20 hover:to-[#7da1ff]/20 transition-all">
                  PDF Report
                </button>
                <button className="p-4 rounded-xl bg-gradient-to-r from-green-100 to-green-200 text-green-700 font-medium hover:from-green-200 hover:to-green-300 transition-all">
                  Excel Data
                </button>
                <button className="p-4 rounded-xl bg-gradient-to-r from-purple-100 to-purple-200 text-purple-700 font-medium hover:from-purple-200 hover:to-purple-300 transition-all">
                  JSON Export
                </button>
                <button className="p-4 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-medium hover:from-gray-200 hover:to-gray-300 transition-all">
                  Share Dashboard
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Close
            </button>
            <button className="px-8 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              Schedule Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


// Export individual modals for use in ProfilePage
export default ProfileModals;