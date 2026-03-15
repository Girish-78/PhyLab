"use client";

import { useState } from "react";
import { PlusCircle, Trash2, Edit, LogOut, UploadCloud } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"materials" | "simulations">("materials");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [fileError, setFileError] = useState("");

  const handleLogout = () => {
    // In a real app, sign out from Supabase here
    router.push("/admin/login");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError("");
    if (file) {
      // 5MB Limit validation
      if (file.size > 5 * 1024 * 1024) {
        setFileError("File is too large! Maximum limit is 5MB.");
        e.target.value = '';
      }
    }
  };

  return (
    <div className="flex-1 w-full bg-brutal-light pb-20">
      {/* Admin Header */}
      <div className="bg-white border-b-3 brutal-border py-6 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-display font-black tracking-tight">Admin Dashboard</h1>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-600 font-bold hover:underline underline-offset-4"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveTab("materials")}
              className={`text-lg font-bold pb-2 px-2 border-b-4 ${activeTab === 'materials' ? 'border-brutal-border' : 'border-transparent text-gray-400 hover:text-gray-800'}`}
            >
              Study Materials
            </button>
            <button 
              onClick={() => setActiveTab("simulations")}
              className={`text-lg font-bold pb-2 px-2 border-b-4 ${activeTab === 'simulations' ? 'border-brutal-border' : 'border-transparent text-gray-400 hover:text-gray-800'}`}
            >
              Simulations
            </button>
          </div>
          <button 
            onClick={() => setUploadOpen(!uploadOpen)}
            className="brutal-btn bg-pastel-mint flex items-center gap-2"
          >
            <PlusCircle className="w-5 h-5" /> Add New
          </button>
        </div>

        {/* Upload Form Modal / Section */}
        {uploadOpen && (
          <div className="brutal-card bg-white mb-10 p-8 relative">
            <button onClick={() => setUploadOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black font-bold">✕ text-xl</button>
            <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
               <UploadCloud className="w-6 h-6" /> Upload New {activeTab === "materials" ? "Material" : "Simulation"}
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => { e.preventDefault(); alert("Uploaded (Mock)!"); setUploadOpen(false); }}>
              <div>
                <label className="block text-sm font-bold mb-2">Title</label>
                <input required type="text" className="w-full brutal-border rounded-md px-4 py-3 focus:outline-none focus:ring-2" placeholder="e.g. Kinematics Worksheet" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Category</label>
                <select className="w-full brutal-border rounded-md px-4 py-3 focus:outline-none focus:ring-2">
                  <option>Class 11</option>
                  <option>Class 12</option>
                  <option>JEE</option>
                  <option>NEET</option>
                </select>
              </div>
              
              {activeTab === "materials" ? (
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold mb-2">File (PDF/DOCX - Max 5MB)</label>
                  <input required type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="w-full brutal-border rounded-md px-4 py-3 bg-gray-50 focus:outline-none focus:ring-2" />
                  {fileError && <p className="text-red-600 text-sm mt-2 font-bold">{fileError}</p>}
                </div>
              ) : (
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold mb-2">Simulation URL</label>
                  <input required type="url" className="w-full brutal-border rounded-md px-4 py-3 focus:outline-none focus:ring-2" placeholder="https://..." />
                </div>
              )}

              <div className="md:col-span-2 flex justify-end">
                <button type="submit" className="brutal-btn bg-black text-white px-8">Upload</button>
              </div>
            </form>
          </div>
        )}

        {/* Content List */}
        <div className="bg-white brutal-border rounded-xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-100 border-b-3 brutal-border">
              <tr>
                <th className="px-6 py-4 font-bold text-gray-700">Title</th>
                <th className="px-6 py-4 font-bold text-gray-700">Category</th>
                <th className="px-6 py-4 font-bold text-gray-700">Date Added</th>
                <th className="px-6 py-4 font-bold text-gray-700 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Mock row */}
              <tr className="border-b-[1px] border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">Sample {activeTab === "materials" ? "Worksheet" : "Simulation"} 1</td>
                <td className="px-6 py-4"><span className="bg-pastel-blue text-xs font-bold px-2 py-1 brutal-border rounded-sm">Class 11</span></td>
                <td className="px-6 py-4 text-gray-500 text-sm">Oct 24, 2023</td>
                <td className="px-6 py-4 flex justify-end gap-3">
                  <button className="p-2 hover:bg-pastel-yellow brutal-border rounded-md group">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-pastel-pink brutal-border rounded-md group text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="p-8 text-center text-gray-500 font-medium">
            (End of mock data. Connect to Supabase to load real entries.)
          </div>
        </div>
      </div>
    </div>
  );
}
