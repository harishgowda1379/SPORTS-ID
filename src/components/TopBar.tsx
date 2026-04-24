import { Search, Bell, Settings } from 'lucide-react';

export function TopBar() {
  return (
    <header className="bg-slate-950/80 backdrop-blur-xl border-b border-slate-800 shadow-sm flex justify-between items-center w-full px-6 py-3 fixed top-0 left-0 right-0 z-50 ml-0 lg:ml-64">
      <div className="flex items-center gap-8">
        <span className="text-2xl font-black text-indigo-400 tracking-tighter">ProSport Club</span>
        <nav className="hidden md:flex space-x-6">
          <button className="text-indigo-400 font-bold border-b-2 border-indigo-400 font-lexend text-sm font-medium">Registration</button>
          <button className="text-slate-400 font-lexend text-sm font-medium hover:bg-slate-900 transition-colors px-2 py-1 rounded">My ID Card</button>
          <button className="text-slate-400 font-lexend text-sm font-medium hover:bg-slate-900 transition-colors px-2 py-1 rounded">Admin Dashboard</button>
        </nav>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center bg-slate-900 rounded-full px-4 py-1.5 border border-slate-800">
          <Search className="w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent border-none focus:ring-0 text-sm w-32 lg:w-48 ml-2 text-slate-200"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-slate-900 text-slate-400 transition-colors active:scale-95">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 rounded-full hover:bg-slate-900 text-slate-400 transition-colors active:scale-95">
            <Settings className="w-5 h-5" />
          </button>
        </div>
        
        <div className="w-px h-6 bg-slate-800 mx-2 hidden sm:block"></div>
        
        <img 
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
          alt="Profile"
          className="w-9 h-9 rounded-full object-cover border border-indigo-500/50 shadow-lg shadow-indigo-500/10"
          referrerPolicy="no-referrer"
        />
      </div>
    </header>
  );
}
