import React, { useState, useEffect } from 'react';
import { Upload, Plus, Image as ImageIcon, Trash2 } from 'lucide-react';

interface Post {
  id: number;
  title: string;
  artist: string;
  city: string;
  image: string;
  date: string;
}

export default function Dashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  
  // Form state
  const [title, setTitle] = useState('');
  const [city, setCity] = useState('');
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('rp_user_posts');
    if (saved) {
      setPosts(JSON.parse(saved));
    }
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageSrc(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !city || !imageSrc) return;

    const newPost: Post = {
      id: Date.now(),
      title,
      artist: 'Current User', // Mocked
      city,
      image: imageSrc,
      date: new Date().toISOString(),
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('rp_user_posts', JSON.stringify(updatedPosts));
    
    // Reset
    setTitle('');
    setCity('');
    setImageSrc(null);
    setIsCreating(false);
  };

  const handleDelete = (id: number) => {
    const updated = posts.filter(p => p.id !== id);
    setPosts(updated);
    localStorage.setItem('rp_user_posts', JSON.stringify(updated));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-display font-bold mb-2">Artist Dashboard</h1>
          <p className="text-foreground/70">Manage your portfolio and community posts.</p>
        </div>
        <button 
          onClick={() => setIsCreating(!isCreating)}
          className="px-6 py-3 rounded-full bg-rp-teal text-white font-bold hover:bg-rp-teal/90 transition-colors flex items-center gap-2"
        >
          {isCreating ? 'Cancel' : <><Plus className="w-5 h-5" /> New Post</>}
        </button>
      </div>

      {isCreating && (
        <div className="bg-card border border-white/10 rounded-2xl p-6 shadow-xl mb-12 animate-in fade-in slide-in-from-top-4">
          <h2 className="text-2xl font-bold mb-6">Create New Post</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                {!imageSrc ? (
                  <label className="border-2 border-dashed border-white/20 rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer hover:border-rp-magenta/50 hover:bg-white/5 transition-all">
                    <Upload className="w-8 h-8 text-foreground/40 mb-4" />
                    <span className="font-medium">Upload Artwork</span>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </label>
                ) : (
                  <div className="relative rounded-xl overflow-hidden border border-white/10 h-64">
                    <img src={imageSrc} alt="Preview" className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => setImageSrc(null)}
                      className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-red-500 text-white rounded-full transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Artwork Title</label>
                  <input 
                    type="text" 
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-rp-magenta transition-colors"
                    placeholder="What is this piece called?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">City / Location</label>
                  <input 
                    type="text" 
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-rp-magenta transition-colors"
                    placeholder="e.g. Lahore, Pakistan"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={!title || !city || !imageSrc}
                  className="w-full py-3 rounded-xl bg-gradient-rp text-white font-bold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                  Publish to Community Feed
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold mb-6">Your Posts</h2>
        {posts.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/20 rounded-2xl">
            <ImageIcon className="w-12 h-12 text-foreground/20 mx-auto mb-4" />
            <p className="text-foreground/50">You haven't posted anything yet.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map(post => (
              <div key={post.id} className="bg-card border border-white/10 rounded-xl overflow-hidden group">
                <div className="relative h-48">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button 
                      onClick={() => handleDelete(post.id)}
                      className="p-2 bg-red-500 text-white rounded-full hover:scale-110 transition-transform"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg">{post.title}</h3>
                  <p className="text-sm text-foreground/60">{post.city}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
