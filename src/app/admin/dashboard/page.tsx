"use client";

import { useState, useEffect, useTransition } from "react";
import { PlusCircle, Trash2, Edit, LogOut, UploadCloud } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { logout } from "./actions";

// Opt out of static rendering to ensure fresh data and fix SSR cookie build errors
export const dynamic = 'force-dynamic';

export default function AdminDashboard() {
  const supabase = createClient();
  const [activeTab, setActiveTab] = useState<"materials" | "simulations">("materials");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [fileError, setFileError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [isLoggingOut, startLogoutTransition] = useTransition();

  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Class 11");
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");

  // Data states
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    setLoading(true);
    const table = activeTab === "materials" ? "study_materials" : "simulations";
    const { data, error } = await supabase.from(table).select("*").order("created_at", { ascending: false });
    
    if (error) {
      console.error("Error fetching items:", error);
    } else {
      setItems(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, [activeTab]);

  const handleLogout = () => {
    startLogoutTransition(async () => {
      await logout();
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    setFileError("");
    if (selectedFile) {
      // 5MB Limit validation
      if (selectedFile.size > 5 * 1024 * 1024) {
        setFileError("File is too large! Maximum limit is 5MB.");
        e.target.value = '';
        setFile(null);
      } else {
        setFile(selectedFile);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      if (activeTab === "materials") {
        if (!file) throw new Error("Please select a file to upload.");

        // 1. Generate unique filename and upload to 'study_material' bucket
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9]/g, '')}.${fileExt}`;
        
        const { error: storageError } = await supabase.storage
          .from("study_material")
          .upload(fileName, file);

        if (storageError) throw storageError;

        // 2. Get Public URL
        const { data: { publicUrl } } = supabase.storage
          .from("study_material")
          .getPublicUrl(fileName);

        // 3. Insert into Database
        const { error: dbError } = await supabase
          .from("study_materials")
          .insert([{ title, category, file_url: publicUrl }]);

        if (dbError) throw dbError;

      } else {
        // Simulations: Insert directly into Database
        if (!url) throw new Error("Please enter a simulation URL.");
        
        const { error: dbError } = await supabase
          .from("simulations")
          .insert([{ title, category, content_url: url }]);
          
        if (dbError) throw dbError;
      }

      alert("Upload successful!");
      
      // Reset form & Refresh data
      setTitle("");
      setFile(null);
      setUrl("");
      setUploadOpen(false);
      fetchItems();

    } catch (error: any) {
      console.error("Upload error:", error);
      alert(`Error: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, isMaterial: boolean) => {
    if (!confirm("Are you sure you want to delete this item?")) return;

    try {
      const table = isMaterial ? "study_materials" : "simulations";
      const { error } = await supabase.from(table).delete().eq("id", id);
      
      if (error) throw error;
      fetchItems();
    } catch (error: any) {
      console.error("Delete error:", error);
      alert("Error deleting item.");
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
            disabled={isLoggingOut}
            className="flex items-center gap-2 text-red-600 font-bold hover:underline underline-offset-4 disabled:opacity-50"
          >
            <LogOut className="w-5 h-5" /> {isLoggingOut ? "Logging out..." : "Logout"}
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

        {/* Upload Form Modal */}
        {uploadOpen && (
          <div className="brutal-card bg-white mb-10 p-8 relative">
            <button onClick={() => setUploadOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black font-bold">✕ text-xl</button>
            <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
               <UploadCloud className="w-6 h-6" /> Upload New {activeTab === "materials" ? "Material" : "Simulation"}
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-bold mb-2">Title</label>
                <input 
                  required 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full brutal-border rounded-md px-4 py-3 focus:outline-none focus:ring-2" 
                  placeholder="e.g. Kinematics Worksheet" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full brutal-border rounded-md px-4 py-3 focus:outline-none focus:ring-2"
                >
                  <option>Class 11</option>
                  <option>Class 12</option>
                  <option>JEE</option>
                  <option>NEET</option>
                </select>
              </div>
              
              {activeTab === "materials" ? (
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold mb-2">File (PDF/DOCX - Max 5MB)</label>
                  <input 
                    required 
                    type="file" 
                    accept=".pdf,.doc,.docx" 
                    onChange={handleFileChange} 
                    className="w-full brutal-border rounded-md px-4 py-3 bg-gray-50 focus:outline-none focus:ring-2" 
                  />
                  {fileError && <p className="text-red-600 text-sm mt-2 font-bold">{fileError}</p>}
                </div>
              ) : (
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold mb-2">Simulation URL</label>
                  <input 
                    required 
                    type="url" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full brutal-border rounded-md px-4 py-3 focus:outline-none focus:ring-2" 
                    placeholder="https://..." 
                  />
                </div>
              )}

              <div className="md:col-span-2 flex justify-end">
                <button type="submit" disabled={uploading} className="brutal-btn bg-black text-white px-8 disabled:opacity-50">
                  {uploading ? "Uploading..." : "Upload"}
                </button>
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
              {loading ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-500 font-medium">Loading data...</td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-500 font-medium">No items found.</td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="border-b-[1px] border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">
                      {item.title}
                      {activeTab === "materials" && (
                        <a href={item.file_url} target="_blank" rel="noopener noreferrer" className="ml-2 text-xs text-blue-600 underline">View File</a>
                      )}
                      {activeTab === "simulations" && (
                        <a href={item.content_url} target="_blank" rel="noopener noreferrer" className="ml-2 text-xs text-blue-600 underline">View Link</a>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-pastel-blue text-xs font-bold px-2 py-1 brutal-border rounded-sm">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-sm">
                      {new Date(item.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 flex justify-end gap-3">
                      <button 
                        onClick={() => handleDelete(item.id, activeTab === "materials")}
                        className="p-2 hover:bg-pastel-pink brutal-border rounded-md group text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
