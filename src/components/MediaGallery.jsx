import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, User, Search, Maximize2, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import data from '../data/dynasties.json';

// Unsplash fallback URLs to ensure the application renders premium photography out-of-the-box
export const IMAGE_FALLBACKS = {
  "assets/images/brihadisvara_vimana.jpg": "https://images.unsplash.com/photo-1600100397608-f010e42fa4bf?auto=format&fit=crop&w=1200&q=80",
  "assets/images/kallanai_dam.jpg": "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=1200&q=80",
  "assets/images/uttiramerur_inscription.jpg": "https://images.unsplash.com/photo-1608155686393-8fdd966d784d?auto=format&fit=crop&w=1200&q=80",
  "assets/images/meenakshi_gopuram.jpg": "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80",
  "assets/images/gulf_of_mannar_pearls.jpg": "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=1200&q=80",
  "assets/images/muziris_excavation.jpg": "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80",
  "assets/images/thiruvanchikulam_temple.jpg": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80"
};

export const resolveImagePath = (path) => {
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
    return path;
  }
  return IMAGE_FALLBACKS[path] || `/${path}`;
};

export default function MediaGallery({ dynastyId = null }) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState(dynastyId || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const lightboxRef = useRef(null);

  // Statically defined media elements for the 5 dynasties using local image paths from the public directory
  const allMedia = [
    {
      id: "chola_brihadisvara",
      type: "image",
      url: "/images/thanjavur-brihadisvara-temple.jpg",
      caption: "The towering Vimana of Brihadisvara Temple, constructed entirely of interlocking granite by Rajaraja Chola I.",
      alt_text: "A majestic side-angle view of the granite Brihadisvara Temple tower rising into a clear blue sky.",
      location: "Thanjavur, Tamil Nadu, India",
      credit: "Local Asset",
      dynastyId: "chola",
      dynastyName: "Imperial Chola Dynasty",
      themeColor: "text-amber-500 border-amber-500"
    },
    {
      id: "chola_kallanai",
      type: "image",
      url: "/images/ancient-kallanai-dam.jpg",
      caption: "The ancient Kallanai Dam, engineered across the Kaveri River over 2,000 years ago to divert water for massive delta irrigation.",
      alt_text: "Wide shot of the Kallanai Dam with water flowing through its sluice gates.",
      location: "Trichy-Thanjavur Border, Tamil Nadu, India",
      credit: "Local Asset",
      dynastyId: "chola",
      dynastyName: "Imperial Chola Dynasty",
      themeColor: "text-amber-500 border-amber-500"
    },
    {
      id: "pandya_meenakshi",
      type: "image",
      url: "/images/madurai-meenakshi-temple.jpg",
      caption: "The vibrant, multi-layered monumental Gopurams of the Madurai Meenakshi Temple complex.",
      alt_text: "The towering gateway of the Meenakshi Temple, covered with thousands of detailed multi-colored sculptures of deities.",
      location: "Madurai, Tamil Nadu, India",
      credit: "Local Asset",
      dynastyId: ["pandya", "nayak"],
      dynastyName: "Pandya & Nayak Dynasty",
      themeColor: "text-blue-500 border-blue-500"
    },
    {
      id: "chera_coast",
      type: "image",
      url: "/images/chera-coastal-waters.jpg",
      caption: "The coastal waters of the historic Chera kingdom, which anchored trans-oceanic Roman and Egyptian trade networks.",
      alt_text: "A serene view of the palm-fringed Kerala backwaters reflecting the sun and sky.",
      location: "Muziris/Malabar Coast, Kerala, India",
      credit: "Local Asset",
      dynastyId: "chera",
      dynastyName: "Chera Dynasty",
      themeColor: "text-emerald-500 border-emerald-500"
    },
    {
      id: "pallava_rock",
      type: "image",
      url: "/images/pallava-rock.jpg",
      caption: "Monolithic Pallava rock-cut architecture carved directly into the seaside cliffs of Mamallapuram.",
      alt_text: "Monolithic rock carvings and temples showing Pallava architectural styles carved into granite cliffs.",
      location: "Mahabalipuram, Tamil Nadu, India",
      credit: "Local Asset",
      dynastyId: "pallava",
      dynastyName: "Pallava Dynasty",
      themeColor: "text-purple-500 border-purple-500"
    }
  ];

  // Filter based on selected tab and search query
  const filteredMedia = allMedia.filter(item => {
    const matchesFilter = activeFilter === 'all' || 
                          (Array.isArray(item.dynastyId) 
                            ? item.dynastyId.includes(activeFilter) 
                            : item.dynastyId === activeFilter);
    const matchesSearch = item.caption.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.dynastyName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Handle keyboard events in lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'Escape') setSelectedImageIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, filteredMedia]);

  const handleNext = () => {
    setSelectedImageIndex(prev => (prev === null || prev === filteredMedia.length - 1) ? 0 : prev + 1);
  };

  const handlePrev = () => {
    setSelectedImageIndex(prev => (prev === null || prev === 0) ? filteredMedia.length - 1 : prev - 1);
  };

  const currentImage = selectedImageIndex !== null ? filteredMedia[selectedImageIndex] : null;

  return (
    <div className="w-full space-y-6">
      {/* Filters Header - Only shown in general gallery mode */}
      {!dynastyId && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-white/60 text-sm font-medium flex items-center gap-1.5 mr-2">
              <Filter className="w-4 h-4 text-gold-500" /> Filter:
            </span>
            {[
              { id: 'all', name: 'All Dynasties' },
              { id: 'chola', name: 'Cholas' },
              { id: 'pandya', name: 'Pandyas' },
              { id: 'chera', name: 'Cheras' },
              { id: 'pallava', name: 'Pallavas' },
              { id: 'nayak', name: 'Nayaks' }
            ].map(tab => (
              <button
                key={tab.id}
                id={`filter-btn-${tab.id}`}
                onClick={() => {
                  setActiveFilter(tab.id);
                  setSelectedImageIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === tab.id
                    ? 'bg-gold-500 text-slate-950 font-bold shadow-lg shadow-gold-500/20'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/5'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search by monument, location, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/40 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/30 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-xs"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}

      {/* Grid of Images */}
      {filteredMedia.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredMedia.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl overflow-hidden glass-panel aspect-video cursor-pointer border border-white/5 hover:border-gold-500/30 transition-all duration-500 shadow-md hover:shadow-2xl hover:shadow-gold-500/5"
                onClick={() => setSelectedImageIndex(idx)}
              >
                {/* Image */}
                <img
                  src={resolveImagePath(item.url)}
                  alt={item.alt_text}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 brightness-[0.85] group-hover:brightness-100"
                  loading="lazy"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                
                {/* Details on Hover / Bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2 flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-white/10 text-gold-300 border border-white/10 backdrop-blur-md">
                      {item.dynastyName}
                    </span>
                    <span className="p-1.5 rounded-full bg-gold-500/90 text-slate-950 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h4 className="text-white text-sm font-semibold tracking-wide truncate group-hover:text-gold-300 transition-colors">
                    {item.caption.split('built by')[0].split('showing')[0].trim()}
                  </h4>
                  <p className="text-white/60 text-xs flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="text-center py-16 glass-panel rounded-3xl border border-white/5">
          <p className="text-white/50 text-base">No media elements match your filters or search query.</p>
          <button
            onClick={() => {
              setActiveFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 px-5 py-2 bg-gold-500/10 text-gold-400 border border-gold-500/20 rounded-xl hover:bg-gold-500/20 transition-all text-xs font-semibold"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-caption"
          >
            {/* Background click to close */}
            <div 
              className="absolute inset-0 cursor-zoom-out" 
              onClick={() => setSelectedImageIndex(null)}
            />

            {/* Lightbox Shell */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-6xl glass-panel rounded-3xl border border-white/10 overflow-hidden z-10 flex flex-col lg:flex-row shadow-2xl"
              ref={lightboxRef}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-900/80 text-white hover:bg-white hover:text-slate-950 border border-white/10 transition-all duration-300 shadow-lg"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation Left */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-slate-900/80 text-white hover:bg-white hover:text-slate-950 border border-white/10 transition-all duration-300"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Navigation Right */}
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-slate-900/80 text-white hover:bg-white hover:text-slate-950 border border-white/10 transition-all duration-300"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image Frame */}
              <div className="flex-1 bg-black/40 flex items-center justify-center min-h-[300px] md:min-h-[450px] lg:min-h-[550px] p-6 relative">
                <img
                  src={resolveImagePath(currentImage.url)}
                  alt={currentImage.alt_text}
                  className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
                />
              </div>

              {/* Sidebar Info */}
              <div className="w-full lg:w-96 p-6 md:p-8 bg-slate-900/50 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between gap-6 shrink-0">
                <div className="space-y-6">
                  {/* Dynasty Header */}
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-white/5 text-gold-300 border border-white/15">
                      {currentImage.dynastyName}
                    </span>
                    <h3 id="lightbox-caption" className="text-xl md:text-2xl font-serif font-bold text-white mt-3 leading-snug">
                      {currentImage.caption.split(',')[0]}
                    </h3>
                  </div>

                  {/* Description / Alt text */}
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase font-semibold text-white/40 tracking-wider">Historical Context</h4>
                    <p className="text-sm text-white/80 leading-relaxed font-light">
                      {currentImage.caption}
                    </p>
                    <p className="text-xs text-white/50 italic leading-relaxed border-l-2 border-gold-500/30 pl-3 mt-2">
                      Visual description: {currentImage.alt_text}
                    </p>
                  </div>
                </div>

                {/* Metadata Footers */}
                <div className="space-y-3 pt-6 border-t border-white/5 text-xs text-white/70">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-white/5 text-gold-500">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-semibold text-white/40 tracking-wider">Location</div>
                      <span className="font-medium text-white">{currentImage.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-white/5 text-gold-500">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-semibold text-white/40 tracking-wider">Credit / Source</div>
                      <span className="font-medium text-white truncate max-w-[200px] block">{currentImage.credit}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
