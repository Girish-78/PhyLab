import Link from "next/link";
import { Search, Book, Gamepad2, Menu } from "lucide-react";

export function Navbar() {
  return (
    <nav className="w-full bg-white brutal-border border-b-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link href="/" className="font-display font-bold text-2xl tracking-tighter flex items-center gap-2">
              <div className="w-8 h-8 bg-pastel-mint brutal-border rounded-sm flex items-center justify-center">
                <span className="text-xl">⚛</span>
              </div>
              PhyLab
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/materials" className="font-semibold flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Book className="w-5 h-5" />
              Materials
            </Link>
            <Link href="/simulations" className="font-semibold flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Gamepad2 className="w-5 h-5" />
              Simulations
            </Link>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search topics..." 
                className="brutal-border rounded-md pl-10 pr-4 py-1.5 focus:outline-none focus:ring-2 focus:ring-brutal-border w-64"
              />
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button className="p-2 brutal-border rounded-md bg-pastel-yellow">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
