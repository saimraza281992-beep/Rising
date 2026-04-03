import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Instagram, Globe, Mail } from 'lucide-react';
import { motion } from 'motion/react';

const MOCK_DATA = {
  1: {
    title: 'The Colors of Lahore',
    artist: 'Zainab Ali',
    city: 'Lahore',
    heroImage: 'https://picsum.photos/seed/lahore/1920/1080',
    avatar: 'https://picsum.photos/seed/zainab/200/200',
    bio: 'Zainab Ali is a contemporary artist based in Lahore, known for her vibrant depictions of the walled city. Her work bridges the gap between traditional Mughal miniature techniques and modern abstract expressionism.',
    story: 'Growing up in the narrow alleys of Androon Lahore, I was always surrounded by a cacophony of colors, sounds, and history. Every crumbling brick and brightly painted door had a story to tell. My art is an attempt to capture that chaotic, beautiful energy.',
    process: 'I start with a chaotic underpainting, usually in bright acrylics. Then, I slowly build up layers, refining the forms and adding intricate details using fine brushes—a nod to my training in miniature painting. It’s a dialogue between chaos and control.',
    gallery: [
      'https://picsum.photos/seed/lahore1/800/800',
      'https://picsum.photos/seed/lahore2/800/1200',
      'https://picsum.photos/seed/lahore3/1200/800',
    ]
  }
};

export default function Spotlight() {
  const { id } = useParams();
  const data = MOCK_DATA[Number(id) as keyof typeof MOCK_DATA] || MOCK_DATA[1];

  return (
    <article className="pb-20">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[500px] w-full">
        <img 
          src={data.heroImage} 
          alt={data.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        <div className="absolute top-6 left-6 z-10">
          <Link to="/" className="flex items-center gap-2 text-white bg-black/20 hover:bg-black/40 backdrop-blur-md px-4 py-2 rounded-full transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Feed
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 text-rp-orange font-bold tracking-wider uppercase text-sm mb-4">
              <span className="w-8 h-0.5 bg-rp-orange"></span>
              Featured Spotlight
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              {data.title}
            </h1>
            <div className="flex items-center gap-6">
              <img src={data.avatar} alt={data.artist} className="w-16 h-16 rounded-full border-2 border-rp-magenta object-cover" referrerPolicy="no-referrer" />
              <div>
                <h3 className="text-2xl font-bold text-white">{data.artist}</h3>
                <p className="text-white/70 flex items-center gap-1"><MapPin className="w-4 h-4" /> {data.city}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Main Article */}
          <div className="md:col-span-2 space-y-12 text-lg leading-relaxed text-foreground/80">
            <section>
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">The Story</h2>
              <p>{data.story}</p>
            </section>
            
            <section>
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">The Process</h2>
              <p>{data.process}</p>
            </section>

            <section>
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">Gallery</h2>
              <div className="grid gap-6">
                {data.gallery.map((img, i) => (
                  <img key={i} src={img} alt={`Gallery image ${i+1}`} className="w-full rounded-2xl shadow-lg" referrerPolicy="no-referrer" />
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-card border border-white/10 rounded-2xl p-6 sticky top-24">
              <h3 className="font-bold text-xl mb-4">About the Artist</h3>
              <p className="text-sm text-foreground/70 mb-6">{data.bio}</p>
              
              <div className="space-y-4">
                <a href="#" className="flex items-center gap-3 text-sm hover:text-rp-magenta transition-colors">
                  <Instagram className="w-5 h-5" /> @{data.artist.toLowerCase().replace(' ', '')}
                </a>
                <a href="#" className="flex items-center gap-3 text-sm hover:text-rp-magenta transition-colors">
                  <Globe className="w-5 h-5" /> {data.artist.toLowerCase().replace(' ', '')}.com
                </a>
                <a href="#" className="flex items-center gap-3 text-sm hover:text-rp-magenta transition-colors">
                  <Mail className="w-5 h-5" /> Contact for Commissions
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <Link 
                  to={`/marketing-kit?image=${encodeURIComponent(data.heroImage)}&title=${encodeURIComponent(data.title)}&artist=${encodeURIComponent(data.artist)}`}
                  className="w-full py-3 rounded-xl bg-gradient-rp text-white font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  Generate Kit for this Art
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
