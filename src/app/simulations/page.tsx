import { SimulationCard } from "@/components/ui/Cards";
import { Search } from "lucide-react";

const simulations = [
  { id: 1, title: "Ohm's Law Explorer", category: "Electricity", color: "bg-pastel-pink" },
  { id: 2, title: "Projectile Motion", category: "Mechanics", color: "bg-pastel-blue" },
  { id: 3, title: "Wave Interference", category: "Optics", color: "bg-pastel-yellow" },
  { id: 4, title: "Pendulum Lab", category: "Mechanics", color: "bg-pastel-mint" },
  { id: 5, title: "Photoelectric Effect", category: "Modern Physics", color: "bg-pastel-lavender" },
  { id: 6, title: "Circuit Construction Kit", category: "Electricity", color: "bg-pastel-peach" },
];

export default function SimulationsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      <div className="mb-10 flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4">
            Interactive <span className="text-pastel-pink">Simulations</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Visualize complex concepts with our collection of physics games and interactive experiments.
          </p>
        </div>
        
        <div className="relative w-full md:w-72">
          <input 
            type="text" 
            placeholder="Search simulations..." 
            className="w-full brutal-border rounded-md pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-brutal-border"
          />
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {simulations.map((s) => (
          <SimulationCard key={s.id} title={s.title} category={s.category} color={s.color} />
        ))}
      </div>
    </div>
  );
}
