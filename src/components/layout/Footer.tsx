export function Footer() {
  return (
    <footer className="w-full bg-brutal-light brutal-border border-t-3 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-xl tracking-tighter">PhyLab</span>
            <span className="text-sm font-medium text-gray-500">© {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-6 text-sm font-medium">
            <a href="#" className="hover:underline underline-offset-4 decoration-2">About</a>
            <a href="#" className="hover:underline underline-offset-4 decoration-2">Privacy</a>
            <a href="#" className="hover:underline underline-offset-4 decoration-2">Terms</a>
            <a href="/admin/login" className="hover:underline underline-offset-4 decoration-2">Admin</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
