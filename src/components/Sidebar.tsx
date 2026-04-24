import { 
  AppWindow, 
  BadgeCheck, 
  LayoutDashboard, 
  PlusCircle, 
  Award 
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Screen } from '../types';

interface SidebarProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function Sidebar({ currentScreen, onNavigate }: SidebarProps) {
  const menuItems = [
    { id: 'registration' as const, label: 'Registration', icon: AppWindow },
    { id: 'success' as const, label: 'My ID Card', icon: BadgeCheck },
    { id: 'admin' as const, label: 'Admin Dashboard', icon: LayoutDashboard },
  ];

  return (
    <aside className="hidden lg:flex flex-col p-4 space-y-2 bg-slate-950/80 backdrop-blur-2xl border-r border-slate-800 h-screen w-64 fixed left-0 top-0 z-40">
      <div className="flex items-center gap-3 px-2 py-4 mb-4">
        <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
          <Award className="w-6 h-6 fill-current" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white leading-tight font-lexend">ProSport</h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Elite Athletics</p>
        </div>
      </div>

      <nav className="space-y-1 flex-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-lexend text-sm active:scale-[0.98]",
              currentScreen === item.id 
                ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 font-semibold"
                : "text-slate-400 hover:text-indigo-400 hover:bg-slate-900/50"
            )}
          >
            <item.icon className={cn("w-5 h-5", currentScreen === item.id && "fill-current")} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-800/50">
        <button 
          onClick={() => onNavigate('registration')}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-lexend font-bold py-3 rounded-xl shadow-lg hover:bg-indigo-500 active:scale-95 transition-all"
        >
          <PlusCircle className="w-5 h-5" />
          New Entry
        </button>
      </div>
    </aside>
  );
}
