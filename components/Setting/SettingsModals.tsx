"use client";

import { useState } from 'react';
import {
  FaTimes,
  FaQuestionCircle,
  FaTrash,
  FaDownload,
  FaExclamationTriangle,
  FaEnvelope,
  FaComment,
  FaFilePdf,
  FaFileWord,
  FaFileExcel,
  FaCalendar,
  FaCheck,
  FaCopy,
  FaShareAlt,
  FaUserCheck,
  FaRobot
} from 'react-icons/fa';

// Contact Support Modal
export const ContactSupportModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'medium',
    category: 'general'
  });

  const handleSubmit = () => {
    console.log('Support request:', formData);
    alert('Support request submitted! We\'ll get back to you within 24 hours.');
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
              <h3 className="text-2xl font-bold text-gray-900">Contact Support</h3>
              <p className="text-gray-600 mt-2">Get help from our support team</p>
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
            <div className="space-y-6">
              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-3">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-3">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-700"
                  />
                </div>
              </div>

              {/* Category & Priority */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-3">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-700"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="technical">Technical Issue</option>
                    <option value="billing">Billing & Payment</option>
                    <option value="feature">Feature Request</option>
                    <option value="bug">Bug Report</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-3">
                    Priority *
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                        { id: 'high', label: 'High', color: 'bg-green-100 text-green-700' },
                        { id: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-700' },
                        { id: 'low', label: 'Low', color: 'bg-red-100 text-red-700' }
                    ].map((priority) => (
                      <button
                        key={priority.id}
                        onClick={() => setFormData({ ...formData, priority: priority.id })}
                        className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                          formData.priority === priority.id 
                            ? `${priority.color} border-2 border-current`
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {priority.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Subject *
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Brief description of your issue"
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-700"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Message *
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  placeholder="Please describe your issue in detail..."
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-700"
                />
              </div>

              {/* Attachment */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Attachments (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#5d81e4] transition-colors">
                  <FaDownload className="w-10 h-10 text-gray-700 mx-auto mb-3" />
                  <p className="text-gray-600 mb-2">Drop files here or click to upload</p>
                  <p className="text-sm text-gray-500">Max file size: 10MB • Supports: PDF, PNG, JPG</p>
                </div>
              </div>

              {/* Support Options */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 text-blue-700 hover:from-blue-100 hover:to-blue-200 transition-all">
                  <FaComment className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">Live Chat</span>
                </button>
                <button className="p-4 rounded-xl bg-gradient-to-r from-green-50 to-green-100 border border-green-200 text-green-700 hover:from-green-100 hover:to-green-200 transition-all">
                  <FaEnvelope className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">Email Us</span>
                </button>
                <button className="p-4 rounded-xl bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 text-purple-700 hover:from-purple-100 hover:to-purple-200 transition-all">
                  <FaRobot className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">AI Assistant</span>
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
              disabled={!formData.name || !formData.email || !formData.subject || !formData.message}
              className={`px-8 py-3 rounded-xl font-medium text-white transition-all duration-300 ${
                formData.name && formData.email && formData.subject && formData.message
                  ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Submit Request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// View Help Center Modal
export const ViewHelpCenterModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Topics', count: 45 },
    { id: 'getting-started', label: 'Getting Started', count: 12 },
    { id: 'resume-analysis', label: 'Resume Analysis', count: 8 },
    { id: 'account', label: 'Account Settings', count: 6 },
    { id: 'billing', label: 'Billing & Subscription', count: 5 },
    { id: 'technical', label: 'Technical Issues', count: 7 },
    { id: 'privacy', label: 'Privacy & Security', count: 7 },
  ];

  const articles = [
    { id: 1, title: 'How to upload your first resume', category: 'getting-started', views: 1245 },
    { id: 2, title: 'Understanding your resume score', category: 'resume-analysis', views: 892 },
    { id: 3, title: 'Improving ATS compatibility', category: 'resume-analysis', views: 756 },
    { id: 4, title: 'Managing subscription plans', category: 'billing', views: 543 },
    { id: 5, title: 'Two-factor authentication setup', category: 'account', views: 432 },
    { id: 6, title: 'Exporting your profile data', category: 'account', views: 321 },
    { id: 7, title: 'Browser compatibility issues', category: 'technical', views: 287 },
    { id: 8, title: 'Data privacy and security', category: 'privacy', views: 198 },
  ];

  const filteredArticles = articles.filter(article => 
    (activeCategory === 'all' || article.category === activeCategory) &&
    article.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-6xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Help Center</h3>
              <p className="text-gray-600 mt-2">Find answers to common questions</p>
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
            {/* Search */}
            <div className="mb-8">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for help articles..."
                  className="w-full px-6 py-4 pl-12 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-700"
                />
                <FaQuestionCircle className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Categories */}
            <div className="mb-8">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Browse by Category</h4>
              <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      activeCategory === cat.id
                        ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cat.label}
                    <span className="ml-2 text-xs opacity-75">({cat.count})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="p-6 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 rounded-xl border border-gray-200 hover:border-[#5d81e4]/30 transition-all duration-300 hover:shadow-lg"
                >
                  <h4 className="text-lg font-bold text-gray-900 mb-3">{article.title}</h4>
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 text-sm bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 text-[#5d81e4] rounded-full">
                      {categories.find(c => c.id === article.category)?.label}
                    </span>
                    <span className="text-sm text-gray-500">{article.views.toLocaleString()} views</span>
                  </div>
                  <button className="mt-4 w-full bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] text-white py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-[1.02]">
                    Read Article
                  </button>
                </div>
              ))}
            </div>

            {/* Popular Topics */}
            <div className="p-6 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-xl border border-[#5d81e4]/20">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Popular Topics</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: 'Resume Score Explained', icon: '📊' },
                  { title: 'Privacy Settings Guide', icon: '🔒' },
                  { title: 'Subscription FAQs', icon: '💰' }
                ].map((topic, idx) => (
                  <div key={idx} className="p-4 bg-white/50 rounded-xl border border-gray-200">
                    <div className="text-2xl mb-2">{topic.icon}</div>
                    <h5 className="font-medium text-gray-900">{topic.title}</h5>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center p-8 border-t border-gray-200/50">
            <div>
              <p className="text-sm text-gray-600">Can't find what you're looking for?</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
              >
                Close
              </button>
              <button className="px-6 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] transition-all duration-300">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Delete Account Modal
export const DeleteAccountModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [confirmText, setConfirmText] = useState('');
  const [reason, setReason] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleDelete = () => {
    console.log('Account deletion confirmed:', { reason, feedback });
    alert('Account deletion initiated. You will receive a confirmation email.');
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
              <h3 className="text-2xl font-bold text-gray-900">Delete Account</h3>
              <p className="text-gray-600 mt-2">This action cannot be undone</p>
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
            {/* Warning */}
            <div className="p-6 bg-gradient-to-r from-red-50 to-red-100/50 rounded-xl border border-red-200 mb-8">
              <div className="flex items-start gap-4">
                <FaExclamationTriangle className="w-8 h-8 text-red-600 flex-shrink-0" />
                <div>
                  <h4 className="text-lg font-bold text-red-800 mb-2">Warning: Permanent Account Deletion</h4>
                  <ul className="space-y-2 text-red-700">
                    <li className="flex items-center gap-2">
                      <FaTimes className="w-4 h-4" />
                      All your resumes and analysis data will be permanently deleted
                    </li>
                    <li className="flex items-center gap-2">
                      <FaTimes className="w-4 h-4" />
                      Your profile information will be removed from our systems
                    </li>
                    <li className="flex items-center gap-2">
                      <FaTimes className="w-4 h-4" />
                      Any active subscriptions will be cancelled immediately
                    </li>
                    <li className="flex items-center gap-2">
                      <FaTimes className="w-4 h-4" />
                      This action cannot be reversed or recovered
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 1: Reason */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-3">
                    Why are you deleting your account? *
                  </label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-700"
                  >
                    <option value="">Select a reason</option>
                    <option value="privacy">Privacy concerns</option>
                    <option value="not-useful">The service wasn't useful</option>
                    <option value="too-expensive">Too expensive</option>
                    <option value="found-better">Found a better alternative</option>
                    <option value="other">Other reason</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-3">
                    Feedback (Optional)
                  </label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={3}
                    placeholder="Please share any feedback to help us improve..."
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-gray-700"
                  />
                </div>

                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                  <p className="text-sm text-yellow-800">
                    <strong>Recommendation:</strong> Consider deactivating your account instead of deleting it. 
                    Deactivation allows you to reactivate your account later and retain your data.
                  </p>
                  <button className="mt-3 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white text-sm font-medium rounded-lg transition-colors">
                    Deactivate Instead
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Confirmation */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <FaExclamationTriangle className="w-16 h-16 text-red-600 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Final Confirmation</h4>
                  <p className="text-gray-600 mb-6">
                    To confirm account deletion, please type <strong>"DELETE MY ACCOUNT"</strong> in the box below.
                  </p>
                </div>

                <div>
                  <input
                    type="text"
                    value={confirmText}
                    onChange={(e) => setConfirmText(e.target.value)}
                    placeholder="Type: DELETE MY ACCOUNT"
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all text-center font-medium text-gray-700"
                  />
                </div>

                <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                  <div className="flex items-center gap-3">
                    <FaTimes className="w-5 h-5 text-red-600" />
                    <p className="text-sm text-red-700">
                      <strong>Immediate Action:</strong> Once confirmed, account deletion begins immediately and cannot be stopped.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Step Indicator */}
            <div className="flex items-center justify-center mt-8 mb-6">
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 1 ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white' : 'bg-gray-200 text-gray-600'}`}>
                  1
                </div>
                <div className="w-16 h-1 bg-gray-300"></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 2 ? 'bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] text-white' : 'bg-gray-200 text-gray-600'}`}>
                  2
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-between gap-4 p-8 border-t border-gray-200/50">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/50 transition-all duration-300"
            >
              Cancel
            </button>
            
            {step === 1 ? (
              <button
                onClick={() => setStep(2)}
                disabled={!reason}
                className={`px-8 py-3 rounded-xl font-medium text-white transition-all duration-300 ${
                  reason
                    ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 hover:shadow-lg transform hover:scale-105'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                Continue to Confirmation
              </button>
            ) : (
              <button
                onClick={handleDelete}
                disabled={confirmText !== 'DELETE MY ACCOUNT'}
                className={`px-8 py-3 rounded-xl font-medium text-white transition-all duration-300 ${
                  confirmText === 'DELETE MY ACCOUNT'
                    ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 hover:shadow-lg transform hover:scale-105'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                Permanently Delete Account
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Export My Data Modal
export const ExportMyDataModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [exportOptions, setExportOptions] = useState({
    profile: true,
    resumes: true,
    analysis: true,
    skills: true,
    experience: true,
    education: true,
    achievements: true,
  });
  const [format, setFormat] = useState('pdf');
  const [email, setEmail] = useState('john.doe@example.com');

  const handleExport = () => {
    console.log('Exporting data:', { exportOptions, format, email });
    alert(`Data export started! You will receive an email at ${email} with your data within 24 hours.`);
    onClose();
  };

  const totalSize = Object.values(exportOptions).filter(Boolean).length * 0.5; // Mock size calculation

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="relative inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/20 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Export My Data</h3>
              <p className="text-gray-600 mt-2">Download your personal data</p>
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
            {/* Email */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Email for Delivery
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-300 focus:border-[#5d81e4] focus:ring-2 focus:ring-[#5d81e4]/20 focus:outline-none transition-all"
              />
              <p className="text-sm text-gray-600 mt-2">
                We'll send your data export to this email address
              </p>
            </div>

            {/* Export Format */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Export Format
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'pdf', label: 'PDF', icon: FaFilePdf, color: 'from-red-500 to-red-600' },
                  { id: 'word', label: 'Word', icon: FaFileWord, color: 'from-blue-500 to-blue-600' },
                  { id: 'excel', label: 'Excel', icon: FaFileExcel, color: 'from-green-500 to-green-600' },
                ].map((formatOption) => {
                  const Icon = formatOption.icon;
                  return (
                    <button
                      key={formatOption.id}
                      onClick={() => setFormat(formatOption.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        format === formatOption.id
                          ? 'border-[#5d81e4] bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10'
                          : 'border-gray-200 hover:border-[#5d81e4]'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${formatOption.color} flex items-center justify-center mx-auto mb-2`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{formatOption.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Data Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Select Data to Export
              </label>
              <div className="space-y-3">
                {Object.entries(exportOptions).map(([key, value]) => (
                  <label key={key} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/30 cursor-pointer transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 flex items-center justify-center">
                        <FaCheck className="w-4 h-4 text-[#5d81e4]" />
                      </div>
                      <div>
                        <span className="font-medium text-gray-900">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                        <p className="text-sm text-gray-600">~0.5 MB</p>
                      </div>
                    </div>
                    <div className="relative inline-block w-12 h-6">
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={(e) => setExportOptions({ ...exportOptions, [key]: e.target.checked })}
                        className="sr-only"
                      />
                      <div className={`block w-12 h-6 rounded-full transition-all duration-300 ${
                        value 
                          ? 'bg-gradient-to-r from-[#52c41a] via-[#63d42a] to-[#74e43a]'
                          : 'bg-gray-300'
                      }`} />
                      <div className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300 ${
                        value ? 'transform translate-x-6' : ''
                      }`} />
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="p-6 bg-gradient-to-r from-[#5d81e4]/10 via-[#6d91f4]/10 to-[#7da1ff]/10 rounded-xl border border-[#5d81e4]/20">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-medium text-gray-900">Export Summary</p>
                  <p className="text-sm text-gray-600">
                    {Object.values(exportOptions).filter(Boolean).length} of {Object.keys(exportOptions).length} sections selected
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{totalSize.toFixed(1)} MB</div>
                  <div className="text-sm text-gray-600">Estimated size</div>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Your data will be processed and sent to your email within 24 hours.
                Large exports may take longer to process.
              </p>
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
              onClick={handleExport}
              className="px-8 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-[#5d81e4] via-[#6d91f4] to-[#7da1ff] hover:from-[#6d91f4] hover:via-[#5d81e4] hover:to-[#4a6fd8] hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Start Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ExportMyDataModal