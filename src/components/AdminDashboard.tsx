import { 
  Users, 
  UserPlus, 
  Globe, 
  Download, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { Member } from '../types';
import { cn } from '../lib/utils';

interface AdminDashboardProps {
  members: Member[];
}

const chartData = [
  { name: 'Jan', value: 40, active: false },
  { name: 'Feb', value: 65, active: false },
  { name: 'Mar', value: 50, active: false },
  { name: 'Apr', value: 85, active: true },
  { name: 'May', value: 60, active: false },
  { name: 'Jun', value: 75, active: false },
];

export function AdminDashboard({ members }: AdminDashboardProps) {
  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-12 lg:ml-64 pt-24 space-y-8 pb-32">
      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Members', value: '12,842', sub: '↑ 8% from last month', icon: Users, color: 'text-indigo-400', border: 'border-l-indigo-500' },
          { label: 'New This Month', value: '432', sub: '12 pending verification', icon: UserPlus, color: 'text-emerald-400', border: 'border-l-emerald-500' },
          { label: 'Active Clubs', value: '28', sub: 'Across 14 cities', icon: Globe, color: 'text-blue-400', border: 'border-l-blue-400' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "glass-card rounded-[2rem] p-6 flex items-center gap-6 shadow-sm border-l-4",
              stat.border
            )}
          >
            <div className={cn("w-14 h-14 bg-slate-900/50 flex items-center justify-center rounded-2xl border border-slate-800", stat.color)}>
              <stat.icon className="w-8 h-8 fill-current" />
            </div>
            <div>
              <p className="font-inter text-[10px] font-bold uppercase tracking-widest text-slate-500">{stat.label}</p>
              <h4 className="font-lexend text-3xl font-extrabold text-white leading-tight">{stat.value}</h4>
              <p className={cn("text-[10px] font-bold uppercase tracking-tighter mt-1", i === 0 ? "text-emerald-400" : i === 1 ? "text-orange-400" : "text-slate-500")}>
                {stat.sub}
              </p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Directory Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-[2.5rem] overflow-hidden shadow-sm flex flex-col"
      >
        <div className="p-8 border-b border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="font-lexend text-2xl font-bold text-white tracking-tight">Member Directory</h3>
            <p className="text-sm text-slate-500">Manage and oversee all registered club participants</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-900/50 border border-slate-800 text-slate-200 font-lexend font-bold rounded-xl hover:bg-slate-900 transition-all active:scale-95">
              <Download className="w-5 h-5" />
              <span className="text-sm">Export CSV</span>
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-lexend font-bold rounded-xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20 active:scale-95">
              <Plus className="w-5 h-5" />
              <span className="text-sm">Add Member</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-900/30">
              <tr>
                {['Unique ID', 'Full Name', 'Phone', 'Aadhaar', 'City', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-8 py-4 font-inter text-[10px] font-bold text-slate-500 uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {members.map((member) => (
                <tr key={member.id} className="hover:bg-indigo-500/5 transition-colors group">
                  <td className="px-8 py-5 font-lexend font-bold text-indigo-400">#PSC-24-{member.id.slice(0, 3)}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold text-xs border border-indigo-500/20">
                        {member.fullName.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-200">{member.fullName}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-slate-400 font-inter font-medium">{member.phone}</td>
                  <td className="px-8 py-5 text-slate-400 font-mono text-xs opacity-70 tracking-widest">{member.aadhaar}</td>
                  <td className="px-8 py-5 text-slate-400 font-inter font-medium">{member.city}</td>
                  <td className="px-8 py-5">
                    <span className={cn(
                      "flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-full border",
                      member.status === 'Active' 
                        ? "text-emerald-400 bg-emerald-400/5 border-emerald-400/20" 
                        : "text-orange-400 bg-orange-400/5 border-orange-400/20"
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full", member.status === 'Active' ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" : "bg-orange-400")} />
                      {member.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <button className="text-indigo-400 hover:text-indigo-300 font-bold text-[10px] uppercase tracking-widest">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-md">
          <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Showing {members.length} members</span>
          <div className="flex gap-2">
            <button className="p-2 border border-slate-800 rounded-xl hover:bg-slate-900 text-slate-500 disabled:opacity-20" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-5 py-1.5 bg-indigo-600 text-white rounded-xl font-lexend font-bold text-sm shadow-lg shadow-indigo-500/20">1</button>
            <button className="px-5 py-1.5 border border-slate-800 rounded-xl hover:bg-slate-900 text-slate-400 font-lexend font-bold text-sm">2</button>
            <button className="p-2 border border-slate-800 rounded-xl hover:bg-slate-900 text-slate-400">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.section>

      {/* Bento Bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
        {/* Registration Chart */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 glass-card rounded-[2.5rem] p-8 shadow-sm flex flex-col h-80"
        >
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-indigo-400" />
              <h4 className="font-lexend text-xl font-bold text-white tracking-tight">Registration Growth</h4>
            </div>
            <div className="flex gap-6">
              <span className="flex items-center gap-2 text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-indigo-400" /> 2024
              </span>
              <span className="flex items-center gap-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-slate-600" /> 2023
              </span>
            </div>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }}
                  dy={10}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid #1e293b', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', color: '#f1f5f9' }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.active ? '#6366f1' : 'rgba(99, 102, 241, 0.2)'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Elite Performer */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-[2.5rem] p-8 shadow-sm h-80 bg-indigo-600 text-white overflow-hidden relative group"
        >
          <div className="relative z-10 flex flex-col h-full">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-6">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            
            <h4 className="font-lexend text-xl font-bold leading-tight mb-2">Elite Performer</h4>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner group-hover:scale-110 transition-transform duration-500">
                <Award className="w-8 h-8 text-white fill-current" />
              </div>
              <div>
                <h5 className="font-lexend font-bold text-2xl leading-tight">Titan Strikers</h5>
                <p className="text-indigo-100 font-bold font-inter text-xs uppercase tracking-widest">Top recruitment club</p>
              </div>
            </div>
            
            <div className="mt-auto space-y-3">
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-80">
                <span>Monthly Goal</span>
                <span>88%</span>
              </div>
              <div className="w-full h-3 bg-slate-950/30 rounded-full overflow-hidden border border-white/10">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "88%" }}
                  transition={{ delay: 1, duration: 1.5 }}
                  className="h-full bg-emerald-400 rounded-full relative"
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </motion.div>
              </div>
            </div>
          </div>
          
          <Award className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-5 rotate-12" />
        </motion.div>
      </div>
    </div>
  );
}
