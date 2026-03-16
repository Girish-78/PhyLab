import { SimulationCard } from "@/components/ui/Cards";
import { Search } from "lucide-react";
import { supabase } from "@/lib/supabase";

// Opt out of static rendering to ensure fresh data
export const dynamic = 'force-dynamic';

export default async function SimulationsPage() {
  // Fetch real simulations from Supabase
  const { data: simulations, error } = await supabase
    .from("simulations")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching simulations:", error);
  }

  const safeSimulations = simulations || [];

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
        {safeSimulations.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 py-10 font-bold">No simulations added yet. Check back soon!</p>
        ) : (
          safeSimulations.map((s, index) => {
            // Cycle through pastel colors for visual variety
            const colors = ["bg-pastel-pink", "bg-pastel-blue", "bg-pastel-yellow", "bg-pastel-mint", "bg-pastel-lavender", "bg-pastel-peach"];
            const color = colors[index % colors.length];

            return (
              <a key={s.id} href={s.content_url} target="_blank" rel="noopener noreferrer" className="block h-full">
                <SimulationCard 
                  title={s.title} 
                  category={s.category} 
                  color={color} 
                />
              </a>
            );
          })
        )}
      </div>
    </div>
  );
}
