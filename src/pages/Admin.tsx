import React, { useState } from 'react';
import { Shield, Check, X, AlertTriangle } from 'lucide-react';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin2026') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="bg-card border border-white/10 p-8 rounded-2xl max-w-md w-full text-center shadow-2xl">
          <Shield className="w-12 h-12 text-rp-magenta mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Admin Access</h1>
          <p className="text-foreground/60 mb-6">Enter password to access moderation queue.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-rp-magenta text-center"
              placeholder="Password"
            />
            <button type="submit" className="w-full py-3 rounded-lg bg-rp-magenta text-white font-bold hover:bg-rp-magenta/90 transition-colors">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-6">
        <Shield className="w-8 h-8 text-rp-magenta" />
        <h1 className="text-3xl font-display font-bold">Moderation Queue</h1>
      </div>

      <div className="bg-card border border-white/10 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rp-orange" /> Pending Review (2)
          </h2>
        </div>
        
        <div className="divide-y divide-white/10">
          {[1, 2].map((item) => (
            <div key={item} className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
              <img src={`https://picsum.photos/seed/mod${item}/200/200`} alt="Pending" className="w-32 h-32 rounded-lg object-cover" />
              <div className="flex-1">
                <h3 className="font-bold text-xl mb-1">Untitled Submission #{item}</h3>
                <p className="text-sm text-foreground/60 mb-2">Submitted by User123 • 2 hours ago</p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-white/5 rounded text-xs">Auto-scan: Clean</span>
                </div>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <button className="flex-1 md:flex-none px-4 py-2 bg-green-500/20 text-green-500 hover:bg-green-500 hover:text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                  <Check className="w-4 h-4" /> Approve
                </button>
                <button className="flex-1 md:flex-none px-4 py-2 bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                  <X className="w-4 h-4" /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
