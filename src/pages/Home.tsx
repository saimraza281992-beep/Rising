import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, Image as ImageIcon, MapPin } from 'lucide-react';

const MOCK_SPOTLIGHTS = [
  { id: 1, title: 'The Colors of Lahore', artist: 'Zainab Ali', city: 'Lahore', image: 'https://picsum.photos/seed/lahore/800/1000' },
  { id: 2, title: 'Neon Rickshaws', artist: 'Ahmed Khan', city: 'Karachi', image: 'https://picsum.photos/seed/rickshaw/800/600' },
  { id: 3, title: 'Mountain Echoes', artist: 'Sara Ahmed', city: 'Islamabad', image: 'https://picsum.photos/seed/mountains/800/1200' },
];

const MOCK_FEED = [
  { id: 101, title: 'New Commission Finished!', artist: 'Aliya M.', city: 'Multan', image: 'https://picsum.photos/seed/art1/600/800' },
  { id: 102, title: 'Studio Vibes', artist: 'Fahad R.', city: 'Peshawar', image: 'https://picsum.photos/seed/art2/800/600' },
  { id: 103, title: 'Abstract Thoughts', artist: 'Nida S.', city: 'Karachi', image: 'https://picsum.photos/seed/art3/600/600' },
  { id: 104, title: 'Digital Portrait', artist: 'Usman T.', city: 'Lahore', image: 'https://picsum.photos/seed/art4/800/1000' },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<'spotlights' | 'feed'>('spotlights');

  return (
    <div className="pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-rp-navy py-20 sm:py-32">
        <div className="absolute inset-0 bg-gradient-rp opacity-20" />
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/pattern/1920/1080')] mix-blend-overlay opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-6xl font-display font-bold text-white mb-6 tracking-tight">
              Spotlighting Pakistan's <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rp-orange to-rp-magenta">Rising Talent</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10">
              Discover vibrant art, connect with creators, and generate stunning marketing kits for your own masterpieces in seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/marketing-kit" className="px-8 py-4 rounded-full bg-gradient-rp text-white font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-lg shadow-rp-magenta/20">
                <Sparkles className="w-5 h-5" /> Generate Marketing Kit
              </Link>
              <Link to="/dashboard" className="px-8 py-4 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 transition-colors backdrop-blur-sm">
                Submit Artwork
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex gap-8 border-b border-white/10 mb-8">
          <button
            onClick={() => setActiveTab('spotlights')}
            className={`pb-4 font-display font-bold text-lg transition-colors relative ${activeTab === 'spotlights' ? 'text-rp-magenta' : 'text-foreground/60 hover:text-foreground'}`}
          >
            Featured Spotlights
            {activeTab === 'spotlights' && (
              <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-rp-magenta" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('feed')}
            className={`pb-4 font-display font-bold text-lg transition-colors relative ${activeTab === 'feed' ? 'text-rp-magenta' : 'text-foreground/60 hover:text-foreground'}`}
          >
            Community Feed
            {activeTab === 'feed' && (
              <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-rp-magenta" />
            )}
          </button>
        </div>

        {/* Grid */}
        <div className="masonry-grid">
          {(activeTab === 'spotlights' ? MOCK_SPOTLIGHTS : MOCK_FEED).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="masonry-item group relative rounded-2xl overflow-hidden bg-card border border-white/5 hover:border-rp-magenta/30 transition-colors"
            >
              <Link to={activeTab === 'spotlights' ? `/spotlight/${item.id}` : '#'}>
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-xl mb-1 group-hover:text-rp-magenta transition-colors">{item.title}</h3>
                  <div className="flex items-center justify-between text-sm text-foreground/70">
                    <span className="font-medium">{item.artist}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.city}</span>
                  </div>
                </div>
              </Link>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                <Link 
                  to={`/marketing-kit?image=${encodeURIComponent(item.image)}&title=${encodeURIComponent(item.title)}&artist=${encodeURIComponent(item.artist)}`}
                  className="bg-background/90 backdrop-blur-sm text-foreground p-2 rounded-full shadow-lg hover:bg-gradient-rp hover:text-white transition-all flex items-center gap-2 text-sm font-medium"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span className="hidden sm:inline pr-2">Make Kit</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
