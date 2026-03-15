import { FileText, Download, Play, Gamepad2 } from "lucide-react";

interface MaterialCardProps {
  title: string;
  topic: string;
  type: "Worksheet" | "Note" | "Cheatsheet";
  onDownload?: () => void;
}

export function MaterialCard({ title, topic, type, onDownload }: MaterialCardProps) {
  const bgColor = type === "Worksheet" ? "bg-pastel-blue" : type === "Note" ? "bg-pastel-yellow" : "bg-pastel-pink";
  
  return (
    <div className="brutal-card flex flex-col h-full hover:-translate-y-1 transition-transform">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-md brutal-border ${bgColor}`}>
          <FileText className="w-5 h-5" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-2 py-1 rounded-sm brutal-border">
          {type}
        </span>
      </div>
      <h3 className="font-display font-bold text-lg mb-1 leading-tight">{title}</h3>
      <p className="text-sm font-medium text-gray-600 mb-6 mt-auto">{topic}</p>
      
      <button 
        onClick={onDownload}
        className="w-full flex items-center justify-center gap-2 brutal-btn bg-white hover:bg-gray-50 text-sm py-2"
      >
        <Download className="w-4 h-4" /> Download PDF
      </button>
    </div>
  );
}

interface SimulationCardProps {
  title: string;
  category: string;
  color?: string;
  onPlay?: () => void;
}

export function SimulationCard({ title, category, color = "bg-pastel-mint", onPlay }: SimulationCardProps) {
  return (
    <div className="brutal-border rounded-xl overflow-hidden bg-white hover:-translate-y-2 transition-transform cursor-pointer flex flex-col h-full shadow-brutal">
      <div className={`h-40 w-full brutal-border border-b-3 ${color} border-l-0 border-r-0 border-t-0 flex items-center justify-center`}>
         <Gamepad2 className="w-12 h-12 opacity-50" />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 block">{category}</span>
        <h3 className="font-display font-bold text-lg mb-4">{title}</h3>
        <button 
          onClick={onPlay}
          className="brutal-btn w-full bg-white flex justify-center items-center gap-2 mt-auto hover:bg-gray-50"
        >
          Play <Play className="w-4 h-4 fill-current" />
        </button>
      </div>
    </div>
  );
}
