import { Home, BarChart3, MessageCircle } from "lucide-react";

export function Sidebar() {
  return (
    <div className="fixed left-0 top-0 h-full w-16 bg-[var(--primary)] flex flex-col items-center py-4 z-30">
      {/* Logo */}
      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mb-8">
        <span className="text-[var(--primary)] font-bold text-sm">F</span>
      </div>
      
      {/* Navigation */}
      <nav className="flex flex-col space-y-4">
        <button className="w-10 h-10 flex items-center justify-center text-white hover:bg-[var(--primary-light)] rounded-lg transition-colors">
          <Home className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 flex items-center justify-center text-white hover:bg-[var(--primary-light)] rounded-lg transition-colors">
          <BarChart3 className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 flex items-center justify-center text-[var(--primary)] bg-white rounded-lg">
          <MessageCircle className="w-5 h-5" />
        </button>
      </nav>
    </div>
  );
}