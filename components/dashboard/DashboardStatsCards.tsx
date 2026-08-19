"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { 
  User, 
  FileText, 
  FolderOpen, 
  Building2, 
} from "lucide-react";

export default function DashboardStatsCards() {
  return (
    <div className="min-h-[60px] bg-white ">
      <div className="max-w-7xl mx-auto p-6 space-y-6">

        <div className="grid lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-6">

            {/* 5️⃣ PROJECTS / PORTFOLIO */}
            <motion.section 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <FolderOpen className="w-5 h-5 text-[#5B7BF5]" />
                  Featured Projects
                </h2>
                <button className="text-[#5B7BF5] text-sm font-medium hover:underline">View All</button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { 
                    title: "E-Commerce Platform", 
                    desc: "Full-stack React & Node.js application",
                    tags: ["React", "Node.js", "MongoDB"],
                    color: "from-blue-500 to-blue-600"
                  },
                  { 
                    title: "AI Dashboard", 
                    desc: "Analytics dashboard with ML integration",
                    tags: ["Python", "TensorFlow", "D3.js"],
                    color: "from-purple-500 to-purple-600"
                  },
                  { 
                    title: "Mobile Banking App", 
                    desc: "React Native fintech application",
                    tags: ["React Native", "Firebase"],
                    color: "from-green-500 to-green-600"
                  },
                  { 
                    title: "SaaS CRM Tool", 
                    desc: "Customer relationship management system",
                    tags: ["Next.js", "PostgreSQL", "AWS"],
                    color: "from-orange-500 to-orange-600"
                  },
                ].map((project, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className={`h-2 w-12 rounded-full bg-gradient-to-r ${project.color} mb-3 group-hover:w-20 transition-all`}></div>
                    <h3 className="font-semibold text-gray-900 mb-1">{project.title}</h3>
                    <p className="text-gray-500 text-sm mb-3">{project.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, j) => (
                        <span key={j} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">{tag}</span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            
            {/* Quick Actions */}
            <motion.section 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 bg-blue-50 rounded-xl text-center hover:bg-blue-100 transition-colors">
                  <FileText className="w-5 h-5 text-[#5B7BF5] mx-auto mb-1" />
                  <span className="text-xs font-medium text-gray-700">New Resume</span>
                </button>
                <button className="p-3 bg-green-50 rounded-xl text-center hover:bg-green-100 transition-colors">
                  <Upload className="w-5 h-5 text-green-600 mx-auto mb-1" />
                  <span className="text-xs font-medium text-gray-700">Upload CV</span>
                </button>
                <button className="p-3 bg-purple-50 rounded-xl text-center hover:bg-purple-100 transition-colors">
                  <Building2 className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                  <span className="text-xs font-medium text-gray-700">Find Jobs</span>
                </button>
                <button className="p-3 bg-orange-50 rounded-xl text-center hover:bg-orange-100 transition-colors">
                  <User className="w-5 h-5 text-orange-600 mx-auto mb-1" />
                  <span className="text-xs font-medium text-gray-700">Edit Profile</span>
                </button>
              </div>
            </motion.section>
          </div>
        </div>
      </div>
    </div>
  );
}

// Missing import
import { Upload } from "lucide-react";