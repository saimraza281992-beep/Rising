import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Upload, Download, Sparkles, Loader2, Image as ImageIcon, LayoutTemplate } from 'lucide-react';
import confetti from 'canvas-confetti';
import JSZip from 'jszip';
import { motion } from 'motion/react';

const TEMPLATES = [
  { id: 't1', name: 'Vibrant Square', width: 1080, height: 1080, type: 'square' },
  { id: 't2', name: 'Story Highlight', width: 1080, height: 1920, type: 'story' },
  { id: 't3', name: 'Dark Elegance', width: 1080, height: 1080, type: 'square' },
  { id: 't4', name: 'Reel Cover', width: 1080, height: 1920, type: 'story' },
];

const CAPTIONS = [
  "Just dropped this new piece! 🎨 What do you guys think? Let me know in the comments! #PakistaniArt #DesiCreatives #RisingPak",
  "Naya art, nayi vibes ✨ So excited to share this with you all. Link in bio for commissions! #ArtOfPakistan #SouthAsianArt",
  "A little glimpse into my creative process today. 🖌️ Really proud of how this turned out. #ArtistOnInstagram #DesiArt",
  "Dil se banaya hai ❤️ Hope this brings a little color to your feed today! #PakistaniArtist #CreativeJourney",
];

export default function MarketingKit() {
  const [searchParams] = useSearchParams();
  const [imageSrc, setImageSrc] = useState<string | null>(searchParams.get('image') || null);
  const [title, setTitle] = useState(searchParams.get('title') || '');
  const [artist, setArtist] = useState(searchParams.get('artist') || '');
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [activeTemplate, setActiveTemplate] = useState(TEMPLATES[0]);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

  const drawTemplate = async (canvas: HTMLCanvasElement, template: typeof TEMPLATES[0], imgElement: HTMLImageElement) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = template.width;
    canvas.height = template.height;

    // Background
    if (template.id === 't1' || template.id === 't2') {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#006D77'); // Teal
      gradient.addColorStop(0.5, '#E91E63'); // Magenta
      gradient.addColorStop(1, '#FF6B00'); // Orange
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
      ctx.fillStyle = '#0B1120'; // Navy
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Draw Image (centered, cover style)
    const padding = template.type === 'square' ? 100 : 150;
    const imgMaxWidth = canvas.width - padding * 2;
    const imgMaxHeight = canvas.height - padding * 3;
    
    const imgRatio = imgElement.width / imgElement.height;
    let drawWidth = imgMaxWidth;
    let drawHeight = drawWidth / imgRatio;
    
    if (drawHeight > imgMaxHeight) {
      drawHeight = imgMaxHeight;
      drawWidth = drawHeight * imgRatio;
    }

    const x = (canvas.width - drawWidth) / 2;
    const y = padding;

    // Shadow
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 15;
    ctx.drawImage(imgElement, x, y, drawWidth, drawHeight);
    ctx.shadowColor = 'transparent';

    // Text
    ctx.textAlign = 'center';
    
    // Title
    ctx.font = 'bold 60px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(title || 'Untitled Artwork', canvas.width / 2, y + drawHeight + 80);

    // Artist
    ctx.font = '40px "Inter", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillText(`by ${artist || 'Unknown Artist'}`, canvas.width / 2, y + drawHeight + 140);

    // Branding
    ctx.font = 'bold 30px "Space Grotesk", sans-serif';
    ctx.fillStyle = template.id === 't3' ? '#E91E63' : '#ffffff';
    ctx.fillText('RisingPak Spotlight', canvas.width / 2, canvas.height - 50);
  };

  useEffect(() => {
    if (imageSrc && canvasRef.current) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        drawTemplate(canvasRef.current!, activeTemplate, img);
        setPreviewUrl(canvasRef.current!.toDataURL('image/jpeg', 0.9));
      };
      img.src = imageSrc;
    }
  }, [imageSrc, title, artist, activeTemplate]);

  const handleDownloadZip = async () => {
    if (!imageSrc) return;
    setIsGenerating(true);

    try {
      const zip = new JSZip();
      const img = new Image();
      img.crossOrigin = "anonymous";
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = imageSrc;
      });

      const tempCanvas = document.createElement('canvas');
      
      // Generate all templates
      for (const template of TEMPLATES) {
        await drawTemplate(tempCanvas, template, img);
        const dataUrl = tempCanvas.toDataURL('image/jpeg', 0.9);
        const base64Data = dataUrl.replace(/^data:image\/(png|jpeg);base64,/, "");
        zip.file(`${template.name.replace(/\s+/g, '_')}_${template.width}x${template.height}.jpg`, base64Data, {base64: true});
      }

      // Add captions
      const captionsText = CAPTIONS.map((c, i) => `Caption Option ${i + 1}:\n${c}\n\n`).join('');
      zip.file("suggested_captions.txt", captionsText);

      const content = await zip.generateAsync({type: "blob"});
      
      // Download
      const url = window.URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = `RisingPak_Kit_${artist.replace(/\s+/g, '_') || 'Artist'}.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      // Success animation
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#006D77', '#E91E63', '#FF6B00']
      });

    } catch (error) {
      console.error("Error generating zip:", error);
      alert("Failed to generate kit. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display font-bold mb-4">Automated Marketing Kit</h1>
        <p className="text-foreground/70 max-w-2xl mx-auto">
          Upload your artwork and instantly generate ready-to-post graphics for Instagram, Facebook, and more. Complete with smart captions!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Controls */}
        <div className="space-y-8">
          <div className="bg-card border border-white/10 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Upload className="w-5 h-5 text-rp-magenta" /> 1. Upload Artwork
            </h2>
            
            {!imageSrc ? (
              <label className="border-2 border-dashed border-white/20 rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer hover:border-rp-magenta/50 hover:bg-white/5 transition-all">
                <ImageIcon className="w-12 h-12 text-foreground/40 mb-4" />
                <span className="font-medium">Click to upload image</span>
                <span className="text-sm text-foreground/50 mt-2">JPG, PNG up to 10MB</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              </label>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-white/10 group">
                <img src={imageSrc} alt="Preview" className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <label className="px-4 py-2 bg-white text-black rounded-full font-medium cursor-pointer hover:scale-105 transition-transform">
                    Change Image
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="bg-card border border-white/10 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <LayoutTemplate className="w-5 h-5 text-rp-orange" /> 2. Details
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Artwork Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-rp-magenta transition-colors"
                  placeholder="e.g. Neon Rickshaw"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Artist Name</label>
                <input 
                  type="text" 
                  value={artist}
                  onChange={(e) => setArtist(e.target.value)}
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-rp-magenta transition-colors"
                  placeholder="e.g. Ahmed Khan"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-card border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-rp-teal" /> 3. Live Preview
          </h2>
          
          <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
            {TEMPLATES.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTemplate(t)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTemplate.id === t.id ? 'bg-rp-magenta text-white' : 'bg-white/5 hover:bg-white/10'}`}
              >
                {t.name}
              </button>
            ))}
          </div>

          <div className="flex-1 bg-background/50 rounded-xl border border-white/5 flex items-center justify-center p-4 min-h-[400px]">
            {previewUrl ? (
              <motion.img 
                key={activeTemplate.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                src={previewUrl} 
                alt="Template Preview" 
                className="max-w-full max-h-[500px] object-contain rounded-lg shadow-2xl"
              />
            ) : (
              <div className="text-center text-foreground/40">
                <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Upload an image to see preview</p>
              </div>
            )}
          </div>

          <button
            onClick={handleDownloadZip}
            disabled={!imageSrc || isGenerating}
            className="mt-6 w-full py-4 rounded-xl bg-gradient-rp text-white font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-rp-magenta/20"
          >
            {isGenerating ? (
              <><Loader2 className="w-6 h-6 animate-spin" /> Generating Kit...</>
            ) : (
              <><Download className="w-6 h-6" /> Download Full Kit (ZIP)</>
            )}
          </button>
          <p className="text-center text-xs text-foreground/50 mt-3">
            Includes 4 high-res images + suggested captions
          </p>
        </div>
      </div>
      
      {/* Hidden canvas for generation */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
