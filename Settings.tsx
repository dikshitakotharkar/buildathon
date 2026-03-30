import React, { useState } from "react";
import { Settings as SettingsIcon, DollarSign, Save, Shield, User, Bell, Globe } from "lucide-react";
import { AppState } from "../types";
import { cn } from "../lib/utils";

interface SettingsProps {
  state: AppState;
  onSetMonthlyLimit: (limit: number) => void;
}

export function Settings({ state, onSetMonthlyLimit }: SettingsProps) {
  const [limit, setLimit] = useState(state.monthlyLimit.toString());
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSetMonthlyLimit(parseFloat(limit));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">Settings</h2>
        <p className="text-white/40 text-sm mt-1">Manage your preferences and budget limits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-8 rounded-3xl bg-[#151518] border border-white/5 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Budget Configuration</h3>
                <p className="text-white/40 text-xs mt-0.5">Define your global monthly spending limit.</p>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Monthly Spending Limit</label>
                <div className="relative group max-w-sm">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-emerald-400 transition-colors" />
                  <input
                    type="number"
                    value={limit}
                    onChange={(e) => setLimit(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/5 rounded-2xl text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/40 transition-all font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                className={cn(
                  "flex items-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all active:scale-95 group shadow-lg shadow-indigo-600/10",
                  saved 
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20" 
                    : "bg-indigo-600 hover:bg-indigo-500 text-white"
                )}
              >
                {saved ? <Save className="w-5 h-5" /> : <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />}
                {saved ? "Settings Saved!" : "Save Changes"}
              </button>
            </form>
          </div>

          {/* Other Sections (Placeholders) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#151518] border border-white/5 opacity-40 cursor-not-allowed group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <User className="w-5 h-5 text-white/40" />
                </div>
                <span className="text-white/60 font-medium">Profile Settings</span>
              </div>
              <p className="text-xs text-white/20">Manage your personal information and avatar.</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#151518] border border-white/5 opacity-40 cursor-not-allowed group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-white/40" />
                </div>
                <span className="text-white/60 font-medium">Notifications</span>
              </div>
              <p className="text-xs text-white/20">Configure alerts for budget limits and activity.</p>
            </div>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-600/10 to-purple-700/10 border border-white/5 backdrop-blur-sm">
            <Shield className="w-8 h-8 text-indigo-400 mb-4" />
            <h4 className="text-lg font-bold text-white mb-2">Data Privacy</h4>
            <p className="text-sm text-white/40 leading-relaxed">
              Your financial data is stored locally in your browser. We don't sync your data to any external servers, ensuring your privacy remains intact.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-[#151518] border border-white/5">
            <Globe className="w-8 h-8 text-purple-400 mb-4" />
            <h4 className="text-lg font-bold text-white mb-2">Currency & Locale</h4>
            <p className="text-sm text-white/40 leading-relaxed">
              Currently using USD ($) as the default currency. Multi-currency support is coming in a future update.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
