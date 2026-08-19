// D:\profilex\profilex-fe\components\dashboard\Dashboard.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { uploadResume } from "../utils/api";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function Dashboard() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
// Update the handleFileChange function in Dashboard.tsx
const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  setIsUploading(true);
  setError(null);

  try {
    console.log("📤 Uploading file:", file.name);
    
    const responseData = await uploadResume(file, token || "");
    
    console.log("✅ Upload response received:");
    console.log("🔍 Response structure:", responseData);
    
    // Store the complete API response
    localStorage.setItem("resumeAnalysis", JSON.stringify(responseData));
    
    // Try to extract resume ID from different possible response structures
    let resumeId;
    
    if (responseData.id) {
      resumeId = responseData.id;
    } else if (responseData.data && responseData.data.id) {
      resumeId = responseData.data.id;
    } else if (responseData.resumeId) {
      resumeId = responseData.resumeId;
    } else if (responseData.success && responseData.data && responseData.data.id) {
      resumeId = responseData.data.id;
    }
    
    console.log("🎯 Extracted Resume ID:", resumeId);
    
    if (resumeId) {
      console.log(`⏳ Navigating to analysis page with ID: ${resumeId}`);
      router.push(`/analysis?id=${resumeId}`);
    } else {
      console.log("⚠️ No resume ID found in response");
      console.log("📋 Full response:", JSON.stringify(responseData, null, 2));
      
      // Try to find ID in nested structures
      const findIdInObject = (obj: any): string | null => {
        if (typeof obj !== 'object' || obj === null) return null;
        
        if (obj.id) return obj.id;
        if (obj.resumeId) return obj.resumeId;
        if (obj._id) return obj._id;
        
        for (const key in obj) {
          if (typeof obj[key] === 'object') {
            const found = findIdInObject(obj[key]);
            if (found) return found;
          }
        }
        
        return null;
      };
      
      const foundId = findIdInObject(responseData);
      if (foundId) {
        console.log(`🔍 Found ID in nested structure: ${foundId}`);
        router.push(`/analysis?id=${foundId}`);
      } else {
        console.log("📝 Navigating without ID");
        router.push("/analysis");
      }
    }
    
  } catch (err: any) {
    console.error("❌ Upload error:", err);
    setError(err.message || "Upload failed. Please try again.");
    setIsUploading(false);
  }
};
  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <section className="w-full min-h-[80vh] bg-white pt-12 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 max-w-xl"
        >
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-[56px] font-bold text-[#1a1a2e] leading-[1.1] tracking-tight"
          >
            Get Expert Feedback
            <br />
            on your{" "}
            <span className="text-[#5B7BF5] relative inline-block">
              Resume
              <svg
                className="absolute -bottom-1 left-0 w-full h-2"
                viewBox="0 0 140 8"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 6C35 1 105 1 140 6"
                  stroke="#5B7BF5"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="opacity-50"
                />
              </svg>
            </span>
            ,
            <br />
            instantly.
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 text-lg leading-relaxed max-w-md"
          >
            Our free AI-powered resume checker scores your resume on key
            criteria recruiters and hiring managers look for. Get actionable
            steps to revamp your resume and land more interviews.
          </motion.p>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Upload Box */}
          <motion.div
            onClick={!isUploading ? handleButtonClick : undefined}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={!isUploading ? { scale: 1.02 } : {}}
            className={`border-2 border-dashed rounded-2xl p-8 text-center w-full max-w-sm transition-all ${
              isUploading
                ? "border-blue-200 bg-blue-50 cursor-wait"
                : "border-blue-300 bg-white hover:border-[#5B7BF5] hover:shadow-lg cursor-pointer"
            }`}
          >
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              ref={fileInputRef}
              className="hidden"
              onChange={handleFileChange}
              disabled={isUploading}
            />

            {isUploading ? (
              <div className="py-4">
                <Loader2 className="w-10 h-10 mx-auto text-[#5B7BF5] animate-spin mb-4" />
                <p className="text-gray-800 font-medium">
                  Analyzing your resume...
                </p>
                <p className="text-gray-400 text-sm mt-1">
                  Redirecting to results...
                </p>
              </div>
            ) : (
              <>
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mb-4"
                >
                  <svg
                    className="w-10 h-10 mx-auto text-[#5B7BF5]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </motion.div>

                <p className="text-gray-800 font-medium mb-1">
                  Drop your resume here or choose a file
                </p>
                <p className="text-gray-400 text-sm mb-6">
                  PDF & DOCX only. Max 2MB.
                </p>

                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 10px 25px -5px rgba(91, 123, 245, 0.4)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-3 bg-[#5B7BF5] text-white rounded-lg font-semibold shadow-md hover:bg-[#4a6ae0] transition-colors"
                >
                  Drop Your Resume
                </motion.button>
              </>
            )}
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3 pt-2"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-sm"
                >
                  <Image
                    src={`https://i.pravatar.cc/150?img=${i + 25}`}
                    alt={`User ${i}`}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-4 h-4 text-yellow-400 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            <p className="text-sm text-gray-600">
              Trusted by over{" "}
              <span className="text-gray-900 font-semibold">one million</span>{" "}
              job seekers globally
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE - MONITOR DISPLAY */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="relative flex items-center justify-center"
        >
          {/* Connection Lines SVG */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 500 400"
            preserveAspectRatio="xMidYMid meet"
          >
            <motion.path
              d="M 80 60 Q 120 40 150 80"
              stroke="#E5E7EB"
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            />
            <motion.path
              d="M 420 70 Q 380 50 350 80"
              stroke="#E5E7EB"
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
            />
            <motion.path
              d="M 100 320 Q 140 280 180 260"
              stroke="#E5E7EB"
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            />
          </svg>

          {/* Avatars */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
            className="absolute -top-4 left-12 z-20"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="w-12 h-12 rounded-full border-3 border-white shadow-lg overflow-hidden bg-gray-100">
                <Image
                  src="https://i.pravatar.cc/150?img=32"
                  alt="Expert"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white"></div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
            className="absolute top-0 right-8 z-20"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="w-10 h-10 rounded-full border-3 border-white shadow-lg overflow-hidden bg-gray-100"
            >
              <Image
                src="https://i.pravatar.cc/150?img=44"
                alt="Recruiter"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 200 }}
            className="absolute -bottom-4 left-16 z-30"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="relative"
            >
              <div className="w-14 h-14 rounded-full border-3 border-white shadow-lg overflow-hidden bg-gray-100">
                <Image
                  src="https://i.pravatar.cc/150?img=5"
                  alt="Hiring Manager"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-1 -right-1 bg-[#5B7BF5] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md">
                PRO
              </div>
            </motion.div>
          </motion.div>

          {/* Monitor */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-full max-w-md"
          >
            <div className="bg-[#1e293b] rounded-2xl p-3 shadow-2xl">
              <div className="bg-white rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                  <span className="text-[#5B7BF5] font-semibold text-sm">
                    Profilex
                  </span>
                  <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-100"></div>
                    <div className="w-6 h-6 rounded-full bg-gray-100"></div>
                  </div>
                </div>

                <div className="p-5 grid grid-cols-3 gap-4">
                  <div className="col-span-2 bg-gray-50 rounded-xl p-6 flex items-center justify-center min-h-[140px]">
                    <div className="relative w-24 h-24">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="48"
                          cy="48"
                          r="40"
                          stroke="#E5E7EB"
                          strokeWidth="8"
                          fill="none"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r="40"
                          stroke="#5B7BF5"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray="251.2"
                          strokeDashoffset="60"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold text-gray-800">
                          76%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-gray-50 rounded-xl p-3 h-[64px] flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 bg-gray-200 rounded w-full"></div>
                        <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3 h-[64px] flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex-shrink-0"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 bg-gray-200 rounded w-full"></div>
                        <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3 h-[80px]">
                    <div className="h-2 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-2 bg-gray-200 rounded w-3/4 mb-3"></div>
                    <div className="flex items-end gap-1 h-8">
                      {[30, 50, 40, 70, 45].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-blue-200 rounded-t"
                          style={{ height: `${h}%` }}
                        ></div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3 h-[80px]">
                    <div className="h-2 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3 h-[80px] flex items-center justify-center">
                    <div className="relative w-12 h-12">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          stroke="#E5E7EB"
                          strokeWidth="4"
                          fill="none"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          stroke="#10B981"
                          strokeWidth="4"
                          fill="none"
                          strokeDasharray="125.6"
                          strokeDashoffset="30"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-1">
              <div className="w-24 h-3 bg-gray-600 rounded-b-lg"></div>
            </div>
            <div className="flex justify-center">
              <div className="w-32 h-1 bg-gray-200 rounded-full mt-1"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
