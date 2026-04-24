import { 
  CheckCircle2, 
  Download, 
  Home, 
  Verified, 
  QrCode,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';
import { Member } from '../types';

interface SuccessViewProps {
  member: Member;
  onHome: () => void;
}

export function SuccessView({ member, onHome }: SuccessViewProps) {
  return (
    <div className="flex-grow flex items-center justify-center p-6 lg:p-12 lg:ml-64 pt-24">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-5 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
          >
            <CheckCircle2 className="w-4 h-4 fill-current" />
            <span className="font-inter text-xs font-bold uppercase tracking-widest">Registration Complete</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="font-lexend text-5xl font-bold text-white leading-tight"
          >
            Welcome to the <span className="text-indigo-500">Elite League</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-lg text-slate-400"
          >
            Your registration has been successfully processed. Your digital membership is now active and ready for use at all ProSport facilities worldwide.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button className="bg-indigo-600 text-white font-lexend font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all">
              <Download className="w-5 h-5" />
              Download PDF Card
            </button>
            <button 
              onClick={onHome}
              className="border border-slate-800 bg-slate-900/50 text-slate-200 font-inter font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-slate-900 active:scale-[0.98] transition-all"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="pt-8 border-t border-outline-variant flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[
                "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop",
                "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
                "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop"
              ].map((src, i) => (
                <img 
                  key={i} 
                  src={src} 
                  className="w-10 h-10 rounded-full border-2 border-white object-cover" 
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <p className="font-inter text-sm text-on-surface-variant">Join 2,400+ members this month</p>
          </motion.div>
        </div>

        {/* Right Content: The ID Card */}
        <div className="lg:col-span-7 flex justify-center perspective-[1000px]">
          <motion.div 
            initial={{ opacity: 0, rotateY: -20, rotateX: 10 }}
            animate={{ opacity: 1, rotateY: 1, rotateX: 0 }}
            transition={{ delay: 0.4, type: "spring", damping: 12 }}
            className="glass-card w-full max-w-sm rounded-[2rem] overflow-hidden shadow-2xl relative border-white/40 group hover:rotate-0 transition-transform duration-500"
          >
            {/* Card Header */}
            <div className="bg-indigo-600 p-6 flex justify-between items-start text-white">
              <div className="flex items-center gap-2">
                <Award className="w-8 h-8" />
                <span className="font-lexend text-xl font-bold tracking-tight">ProSport</span>
              </div>
              <span className="font-inter text-[10px] font-bold tracking-[0.2em] uppercase opacity-70">Membership Card</span>
            </div>
            
            {/* Card Body */}
            <div className="p-8 space-y-8 bg-gradient-to-br from-indigo-500/10 to-transparent">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-indigo-500/20 shadow-inner flex-shrink-0 bg-slate-900">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="font-inter text-[10px] font-bold text-slate-500 uppercase tracking-widest">Member Name</p>
                    <p className="font-lexend text-2xl font-bold text-white">{member.fullName}</p>
                  </div>
                  <div className="bg-emerald-500/10 px-3 py-1 rounded-full inline-block border border-emerald-500/20">
                    <p className="font-inter text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Gold Member</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-6 pt-2">
                <div>
                  <p className="font-inter text-[10px] font-bold text-slate-500 uppercase tracking-widest">Unique ID</p>
                  <p className="font-lexend text-sm font-bold text-indigo-400 tracking-widest uppercase">MHBOMGLD{member.id.slice(0, 6)}</p>
                </div>
                <div>
                  <p className="font-inter text-[10px] font-bold text-slate-500 uppercase tracking-widest">Club Branch</p>
                  <p className="font-inter text-sm font-bold text-slate-200">{member.city}</p>
                </div>
                <div>
                  <p className="font-inter text-[10px] font-bold text-slate-500 uppercase tracking-widest">Join Date</p>
                  <p className="font-inter text-sm font-bold text-slate-200">{member.joinDate}</p>
                </div>
                <div>
                  <p className="font-inter text-[10px] font-bold text-slate-500 uppercase tracking-widest">Expires</p>
                  <p className="font-inter text-sm font-bold text-slate-200">Oct 24, 2026</p>
                </div>
              </div>

              <div className="pt-6 border-t border-dashed border-slate-800 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-inter text-[10px] font-bold text-slate-500 uppercase tracking-widest">Scan for Entry</p>
                  <p className="text-[10px] leading-tight text-slate-400 max-w-[120px]">This QR code is valid for contactless check-in at any ProSport facility.</p>
                </div>
                <div className="p-2 bg-white rounded-xl shadow-sm">
                  <QrCode className="w-16 h-16 text-slate-950 opacity-90" />
                </div>
              </div>
            </div>

            {/* Card Footer */}
            <div className="p-4 bg-slate-900/50 backdrop-blur-md flex justify-center border-t border-slate-800">
              <p className="font-inter text-[10px] font-bold text-slate-500 flex items-center gap-2">
                <Verified className="w-3 h-3 fill-current text-indigo-500" />
                SECURED BY PROSPORT BIOMETRICS
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
