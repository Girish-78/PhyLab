import { SearchFilter } from "@/components/ui/SearchFilter";
import { MaterialCard } from "@/components/ui/Cards";
import { supabase } from "@/lib/supabase";

// Opt out of static rendering to ensure fresh data
export const dynamic = 'force-dynamic';

export default async function MaterialsPage() {
  // Fetch real materials from Supabase
  const { data: materials, error } = await supabase
    .from("study_materials")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching materials:", error);
  }

  const safeMaterials = materials || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4">
          Study <span className="text-pastel-blue">Materials</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          Browse our extensive collection of worksheets, revision notes, and cheatsheets.
        </p>
      </div>

      <SearchFilter />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {safeMaterials.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 py-10 font-bold">No materials uploaded yet. Check back soon!</p>
        ) : (
          safeMaterials.map((m) => (
            <div key={m.id}>
              <MaterialCard 
                title={m.title} 
                topic={m.category} 
                type="Note" // Defaulting to Note for now as category acts as type/grade combo in current schema 
              />
              <a 
                href={m.file_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-2 w-full flex items-center justify-center gap-2 brutal-btn bg-white hover:bg-gray-50 text-sm py-2 text-center"
              >
                Download File
              </a>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
