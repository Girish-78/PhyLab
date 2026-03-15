import { SearchFilter } from "@/components/ui/SearchFilter";
import { MaterialCard } from "@/components/ui/Cards";

// Mock Data for now
const materials = [
  { id: 1, title: "Kinematics Formula Sheet", topic: "Mechanics", type: "Cheatsheet" as const },
  { id: 2, title: "Laws of Motion Problems", topic: "Mechanics", type: "Worksheet" as const },
  { id: 3, title: "Thermodynamics Revision", topic: "Thermodynamics", type: "Note" as const },
  { id: 4, title: "Electrostatics Basics", topic: "Electromagnetism", type: "Note" as const },
  { id: 5, title: "Wave Optics Interference", topic: "Optics", type: "Worksheet" as const },
  { id: 6, title: "Modern Physics Summary", topic: "Modern Physics", type: "Cheatsheet" as const },
];

export default function MaterialsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4">
          Study <span className="text-pastel-blue">Materials</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          Browse our extensive collection of worksheets, revision notes, and cheatsheets. Use the filters to find exactly what you need for your exams.
        </p>
      </div>

      <SearchFilter />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {materials.map((m) => (
          <MaterialCard key={m.id} title={m.title} topic={m.topic} type={m.type} />
        ))}
      </div>
    </div>
  );
}
