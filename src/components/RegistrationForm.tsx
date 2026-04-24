import { 
  User, 
  MapPin, 
  Calendar, 
  Phone, 
  Fingerprint, 
  Building2, 
  SendHorizontal,
  Users,
  Trophy,
  CheckCircle2,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { cn } from '../lib/utils';

interface RegistrationFormProps {
  onSubmit: (data: any) => void;
}

export function RegistrationForm({ onSubmit }: RegistrationFormProps) {
  const [showAadhaar, setShowAadhaar] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());
    onSubmit(data);
  };

  return (
    <div className="max-w-4xl mx-auto pt-24 pb-12 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center md:text-left"
      >
        <h1 className="font-lexend text-5xl font-bold text-on-surface mb-2 tracking-tight">Member Registration</h1>
        <p className="font-inter text-lg text-on-surface-variant max-w-xl">
          Complete your registration to join the ProSport elite athlete community. 
          Please provide accurate details as they will be used for your official ID card.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden"
      >
        {/* Accent Strip */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-700"></div>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* Full Name */}
          <div className="space-y-2">
            <label className="font-inter text-xs font-bold uppercase tracking-widest text-slate-500">Full Name</label>
            <div className="relative group">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
              <input 
                name="fullName"
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl font-inter focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-slate-200" 
                placeholder="e.g. Michael Jordan" 
                type="text"
              />
            </div>
          </div>

          {/* Club Name */}
          <div className="space-y-2">
            <label className="font-inter text-xs font-bold uppercase tracking-widest text-slate-500">Sports Club Name</label>
            <div className="relative group">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
              <input 
                name="clubName"
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl font-inter focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-slate-200" 
                placeholder="e.g. Chicago Elite Athletics" 
                type="text"
              />
            </div>
          </div>

          {/* Age */}
          <div className="space-y-2">
            <label className="font-inter text-xs font-bold uppercase tracking-widest text-slate-500">Age</label>
            <div className="relative group">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors flex items-center justify-center font-bold text-xs underline">#</div>
              <input 
                name="age"
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl font-inter focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-slate-200" 
                placeholder="Years" 
                type="number"
              />
            </div>
          </div>

          {/* DOB */}
          <div className="space-y-2">
            <label className="font-inter text-xs font-bold uppercase tracking-widest text-slate-500">Date of Birth</label>
            <div className="relative group">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
              <input 
                name="dob"
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl font-inter focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-slate-200 [color-scheme:dark]" 
                type="date"
              />
            </div>
          </div>

          {/* Aadhaar */}
          <div className="space-y-2">
            <label className="font-inter text-xs font-bold uppercase tracking-widest text-slate-500">Aadhaar Number</label>
            <div className="relative group">
              <Fingerprint className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
              <input 
                name="aadhaar"
                required
                className="w-full pl-11 pr-12 py-3 bg-slate-950/50 border border-slate-800 rounded-xl font-inter focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-slate-200" 
                placeholder="XXXX XXXX XXXX" 
                type={showAadhaar ? "text" : "password"}
              />
              <button 
                type="button"
                onClick={() => setShowAadhaar(!showAadhaar)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-indigo-400 p-1 rounded-md transition-colors"
              >
                {showAadhaar ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label className="font-inter text-xs font-bold uppercase tracking-widest text-slate-500">Phone Number</label>
            <div className="relative group">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
              <input 
                name="phone"
                required
                className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl font-inter focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-slate-200" 
                placeholder="+91 XXXXX XXXXX" 
                type="tel"
              />
            </div>
          </div>

          {/* Address */}
          <div className="md:col-span-2 space-y-2">
            <label className="font-inter text-xs font-bold uppercase tracking-widest text-slate-500">Residential Address</label>
            <div className="relative group">
              <MapPin className="absolute left-3 top-4 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
              <textarea 
                name="address"
                required
                rows={2}
                className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl font-inter focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none resize-none text-slate-200" 
                placeholder="Flat No, Building, Street Name..." 
              />
            </div>
          </div>

          {/* State */}
          <div className="space-y-2">
            <label className="font-inter text-xs font-bold uppercase tracking-widest text-slate-500">State</label>
            <select 
              name="state"
              required
              className="w-full px-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl font-inter focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-slate-200 [color-scheme:dark]"
            >
              <option value="" disabled selected>Select State</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Delhi">Delhi</option>
            </select>
          </div>

          {/* City */}
          <div className="space-y-2">
            <label className="font-inter text-xs font-bold uppercase tracking-widest text-slate-500">City</label>
            <select 
              name="city"
              required
              className="w-full px-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl font-inter focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-slate-200 [color-scheme:dark]"
            >
              <option value="" disabled selected>Select City</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Pune">Pune</option>
              <option value="Bangalore">Bangalore</option>
            </select>
          </div>

          {/* Submit */}
          <div className="md:col-span-2 pt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <input type="checkbox" id="terms" required className="w-5 h-5 rounded border-slate-800 bg-slate-950 text-indigo-500 focus:ring-indigo-500" />
              <label htmlFor="terms" className="text-sm text-slate-400">
                I agree to the <button type="button" className="text-indigo-400 font-bold hover:underline">Terms of Service</button> and club rules.
              </label>
            </div>
            
            <button 
              type="submit"
              className="w-full sm:w-auto px-10 py-4 bg-indigo-600 text-white font-lexend font-bold text-lg rounded-2xl shadow-xl shadow-indigo-500/25 hover:bg-indigo-500 active:scale-95 transition-all flex items-center justify-center gap-3 group"
            >
              Submit Registration
              <SendHorizontal className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>
      </motion.div>

      {/* Stats Bento */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Active Members', value: '2.4k+', icon: Users, color: 'text-primary', bg: 'bg-blue-50' },
          { label: 'Championships', value: '156', icon: Trophy, color: 'text-secondary', bg: 'bg-orange-50' },
          { label: 'Club Rank', value: 'Top 3', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="glass-card p-6 rounded-2xl flex items-center gap-4 group hover:scale-[1.02] transition-all"
          >
            <div className={cn("w-12 h-12 rounded-full flex items-center justify-center transition-colors", stat.bg, stat.color)}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="font-inter text-xs font-bold uppercase tracking-wider text-on-surface-variant">{stat.label}</p>
              <p className={cn("font-lexend text-2xl font-extrabold", stat.color)}>{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
