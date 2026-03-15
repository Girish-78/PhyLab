import { Search, Filter } from "lucide-react";

export function SearchFilter() {
  return (
    <div className="w-full flex flex-col md:flex-row gap-4 mb-8">
      <div className="relative flex-1">
        <input 
          type="text" 
          placeholder="Search for topics, concepts, or keywords..." 
          className="w-full brutal-border rounded-md pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-brutal-border text-lg shadow-brutal-active"
        />
        <Search className="w-6 h-6 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>
      
      <div className="flex gap-4">
        <select className="brutal-border rounded-md px-4 py-3 bg-white shadow-brutal-active focus:outline-none focus:ring-2 focus:ring-brutal-border min-w-[150px] appearance-none cursor-pointer">
          <option value="">All Grades</option>
          <option value="11">Class 11</option>
          <option value="12">Class 12</option>
          <option value="jee">JEE</option>
          <option value="neet">NEET</option>
        </select>
        
        <select className="brutal-border rounded-md px-4 py-3 bg-white shadow-brutal-active focus:outline-none focus:ring-2 focus:ring-brutal-border min-w-[150px] appearance-none cursor-pointer">
          <option value="">All Topics</option>
          <option value="mechanics">Mechanics</option>
          <option value="electromagnetism">Electromagnetism</option>
          <option value="optics">Optics</option>
          <option value="thermodynamics">Thermodynamics</option>
        </select>
        
        <button className="brutal-btn bg-pastel-yellow md:hidden flex items-center gap-2 px-4">
          <Filter className="w-5 h-5" /> Filter
        </button>
      </div>
    </div>
  );
}
