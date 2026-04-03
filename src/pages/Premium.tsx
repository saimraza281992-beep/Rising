import { Crown, Check, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Premium() {
  const handleUpgrade = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#006D77', '#E91E63', '#FF6B00']
    });
    alert("Success! You are now a Premium member. (Mock payment successful)");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Crown className="w-16 h-16 text-rp-orange mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Elevate Your Art Career</h1>
        <p className="text-xl text-foreground/70">
          Get unlimited marketing kits, priority feed placement, and exclusive templates to stand out in the South Asian art scene.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Monthly */}
        <div className="bg-card border border-white/10 rounded-3xl p-8 shadow-xl relative overflow-hidden">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2">Pro Creator</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-display font-bold">₹999</span>
              <span className="text-foreground/60">/month</span>
            </div>
          </div>
          <ul className="space-y-4 mb-8">
            {['Unlimited Marketing Kits', '10+ Premium Templates', 'Priority in Community Feed', 'Custom Watermarks'].map((feature, i) => (
              <li key={i} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-rp-teal" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <button onClick={handleUpgrade} className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/20 font-bold transition-colors">
            Subscribe Monthly
          </button>
        </div>

        {/* Lifetime */}
        <div className="bg-gradient-rp rounded-3xl p-1 shadow-2xl relative transform md:-translate-y-4">
          <div className="absolute top-0 right-8 transform -translate-y-1/2">
            <span className="bg-rp-navy text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/20">
              Best Value
            </span>
          </div>
          <div className="bg-card rounded-[23px] p-8 h-full">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                Launch Boost <Zap className="w-5 h-5 text-rp-orange" />
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-display font-bold">₹4,999</span>
                <span className="text-foreground/60">one-time</span>
              </div>
            </div>
            <ul className="space-y-4 mb-8">
              {['Everything in Pro Creator', 'Lifetime Access', '1-on-1 Portfolio Review', 'Featured Spotlight Guarantee'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-rp-magenta" />
                  <span className="font-medium">{feature}</span>
                </li>
              ))}
            </ul>
            <button onClick={handleUpgrade} className="w-full py-4 rounded-xl bg-gradient-rp text-white font-bold hover:opacity-90 transition-opacity shadow-lg shadow-rp-magenta/20">
              Get Lifetime Access
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
