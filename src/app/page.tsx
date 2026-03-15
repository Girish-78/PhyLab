import { Book, FileText, CheckSquare, Gamepad2, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-pastel-lavender/40 py-20 border-b-3 brutal-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight mb-6">
            Explore the <span className="bg-pastel-pink px-2 brutal-border -rotate-2 inline-block">Invisible</span> <br />
            Concepts of Physics
          </h1>
          <p className="text-xl max-w-2xl mx-auto text-gray-700 font-medium mb-10">
            Study materials, interactive simulations, and resources for Class 11, 12, JEE, and NEET.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="brutal-btn bg-pastel-mint text-lg flex items-center gap-2">
              Start Learning <ArrowRight className="w-5 h-5" />
            </button>
            <button className="brutal-btn bg-white text-lg">
              View Simulations
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-display font-bold mb-10 text-center">Resources by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CategoryCard 
            title="Class 11 Physics" 
            bgColor="bg-pastel-blue" 
            icon={<Book className="w-8 h-8" />}
            desc="Motion, Mechanics, Thermodynamics" />
          <CategoryCard 
            title="Class 12 Physics" 
            bgColor="bg-pastel-yellow" 
            icon={<Book className="w-8 h-8" />} 
            desc="Electromagnetism, Optics, Modern Physics" />
          <CategoryCard 
            title="JEE Preparation" 
            bgColor="bg-pastel-peach" 
            icon={<CheckSquare className="w-8 h-8" />} 
            desc="Advanced problem solving & worksheets" />
          <CategoryCard 
            title="NEET Preparation" 
            bgColor="bg-pastel-mint" 
            icon={<FileText className="w-8 h-8" />} 
            desc="Medical entrance focused notes" />
        </div>
      </section>

      {/* Featured Simulations */}
      <section className="bg-brutal-light py-20 border-t-3 brutal-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-4xl font-display font-bold mb-2">Interactive Labs</h2>
              <p className="text-gray-600 font-medium">Visualize complex physics concepts with interactive simulations.</p>
            </div>
            <button className="brutal-btn bg-white hidden md:block">View All</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SimulationCard 
              title="Ohm's Law Explorer" 
              category="Electricity"
              color="bg-pastel-pink" />
            <SimulationCard 
              title="Projectile Motion" 
              category="Mechanics"
              color="bg-pastel-blue" />
            <SimulationCard 
              title="Wave Interference" 
              category="Optics"
              color="bg-pastel-yellow" />
          </div>
        </div>
      </section>
    </div>
  );
}

function CategoryCard({ title, icon, bgColor, desc }: { title: string, icon: React.ReactNode, bgColor: string, desc: string }) {
  return (
    <div className={`brutal-card ${bgColor} hover:-translate-y-2 transition-transform cursor-pointer group`}>
      <div className="bg-white brutal-border w-16 h-16 rounded-md flex items-center justify-center mb-6 mt-2 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="font-display font-bold text-2xl mb-2">{title}</h3>
      <p className="text-sm font-medium opacity-80">{desc}</p>
    </div>
  );
}

function SimulationCard({ title, category, color }: { title: string, category: string, color: string }) {
  return (
    <div className="brutal-border rounded-xl overflow-hidden bg-white hover:-translate-y-2 transition-transform cursor-pointer flex flex-col h-full shadow-brutal">
      <div className={`h-48 w-full brutal-border border-b-3 ${color} border-l-0 border-r-0 border-t-0 flex items-center justify-center`}>
         <Gamepad2 className="w-16 h-16 opacity-50" />
      </div>
      <div className="p-6">
        <span className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 block">{category}</span>
        <h3 className="font-display font-bold text-xl mb-4">{title}</h3>
        <button className="brutal-btn w-full bg-white flex justify-center items-center gap-2">
          Play <Gamepad2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
