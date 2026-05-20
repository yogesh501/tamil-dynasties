import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, Landmark, Image as ImageIcon, 
  ArrowRight, ShieldAlert, Heart, Menu, X, Sparkles
} from 'lucide-react';
import data from './data/dynasties.json';
import DynastyModule from './components/DynastyModule';
import MediaGallery from './components/MediaGallery';

const DYNASTY_CARD_METADATA = {
  chola: {
    emoji: '🐅',
    crest: 'Jumping Tiger',
    borderHover: 'hover:border-amber-500/40',
    textHover: 'group-hover:text-amber-400',
    colorText: 'text-amber-400',
    bgBadge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    gradient: 'from-slate-950 to-amber-950/10',
    specialtyTitle: '"Masters of Ocean & Stone"',
    shortText: 'Pioneered blue-water naval routes, established the local democratic Kudavolai system, and built the massive interlocking granite Brihadisvara Temple.'
  },
  pandya: {
    emoji: '🐟🐟',
    crest: 'Twin Fish',
    borderHover: 'hover:border-blue-500/40',
    textHover: 'group-hover:text-blue-400',
    colorText: 'text-blue-400',
    bgBadge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    gradient: 'from-slate-950 to-blue-950/10',
    specialtyTitle: '"Guardians of Sangam & Pearl"',
    shortText: 'Monopolized the global deep-sea pearl trade across Korkai, patronized classical Tamil Sangam literature assemblies, and expanded Madurai temple complex.'
  },
  chera: {
    emoji: '🏹',
    crest: 'Bow & Arrow',
    borderHover: 'hover:border-emerald-500/40',
    textHover: 'group-hover:text-emerald-400',
    colorText: 'text-emerald-400',
    bgBadge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    gradient: 'from-slate-950 to-emerald-950/10',
    specialtyTitle: '"Pioneers of Spice & Trade"',
    shortText: 'Governed the lucrative trans-oceanic port of Muziris connecting to the Roman Empire, and built heavy timber-framed monsoon-resistant monuments.'
  },
  pallava: {
    emoji: '🦁',
    crest: 'Royal Lion',
    borderHover: 'hover:border-purple-500/40',
    textHover: 'group-hover:text-purple-400',
    colorText: 'text-purple-400',
    bgBadge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    gradient: 'from-slate-950 to-purple-950/10',
    specialtyTitle: '"Inventors of Dravidian Rock Art"',
    shortText: 'Pioneered monolithic stone temples like the Pancha Rathas and Shore Temple, and originated the Pallava Grantha alphabet script exported to Southeast Asia.'
  },
  nayak: {
    emoji: '🛡️',
    crest: 'Golden Shield',
    borderHover: 'hover:border-orange-500/40',
    textHover: 'group-hover:text-orange-400',
    colorText: 'text-orange-400',
    bgBadge: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    gradient: 'from-slate-950 to-orange-950/10',
    specialtyTitle: '"Architects of Mega-Scale Gopurams"',
    shortText: 'Re-engineered Madurai into a cosmic lotus shape, constructed the massive Thousand Pillared Hall, and established the decentralized Poligar system.'
  }
};

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dynasties = data.dynasties;
  const activeDynastyData = dynasties.find(d => d.id === activeView);

  const navigationItems = [
    { id: 'dashboard', name: 'Dashboard' },
    { id: 'chola', name: 'The Cholas' },
    { id: 'pandya', name: 'The Pandyas' },
    { id: 'chera', name: 'The Cheras' },
    { id: 'pallava', name: 'The Pallavas' },
    { id: 'nayak', name: 'The Nayaks' },
    { id: 'gallery', name: 'Media Gallery' }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Premium Navigation Header */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button 
            onClick={() => setActiveView('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gold-600 to-amber-400 flex items-center justify-center shadow-lg shadow-gold-500/20 group-hover:scale-105 transition-transform duration-300">
              <span className="text-xl font-black text-slate-950 font-serif">👑</span>
            </div>
            <div className="text-left">
              <span className="heading-royal text-lg md:text-xl font-black text-white tracking-widest block leading-none">
                MUVENTHAR
              </span>
              <span className="text-[9px] uppercase tracking-widest text-gold-500 font-bold font-sans">
                Tamil Dynasties Encyclopedia
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navigationItems.map(item => (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => {
                  setActiveView(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeView === item.id
                    ? 'bg-gold-500 text-slate-950 font-black shadow-md shadow-gold-500/10'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Mobile/Tablet menu toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden fixed top-20 left-0 right-0 z-30 glass-panel border-b border-white/10 p-4 space-y-2 shadow-2xl max-h-[calc(100vh-80px)] overflow-y-auto"
          >
            {navigationItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  activeView === item.id
                    ? 'bg-gold-500 text-slate-950 font-black'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {/* A. DASHBOARD VIEW */}
          {activeView === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-16"
            >
              {/* Majestic Hero Banner */}
              <section className="text-center space-y-6 max-w-4xl mx-auto py-8">
                <span className="px-4 py-1.5 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/20 text-xs uppercase tracking-widest font-black inline-block">
                  Ancient Sangam & Medieval Tamilakam
                </span>
                <h1 className="heading-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
                  The Imperial Dynasties of <br />
                  <span className="gold-gradient-text text-shadow-gold heading-royal font-black">TAMIL DYNASTIES</span>
                </h1>
                <p className="text-white/60 text-base sm:text-lg lg:text-xl font-light leading-relaxed max-w-3xl mx-auto">
                  For over two millennia, the Cholas, Pandyas, Cheras, Pallavas, and Nayaks ruled South India. 
                  They dominated maritime trade routes, funded immortal classical literature, and engineered granite monuments 
                  revered globally to this day.
                </p>
                <div className="flex justify-center gap-4 pt-4">
                  <a
                    href="#explore-section"
                    className="px-6 py-3.5 bg-gradient-to-r from-gold-600 to-amber-500 hover:from-gold-500 hover:to-amber-400 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-gold-500/15 hover:shadow-gold-500/25 flex items-center gap-2 group"
                  >
                    Begin Exploration <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <button
                    onClick={() => setActiveView('gallery')}
                    className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl text-xs uppercase tracking-wider transition-all border border-white/10 flex items-center gap-2"
                  >
                    Browse Gallery <ImageIcon className="w-4 h-4 text-gold-500" />
                  </button>
                </div>
              </section>

              {/* Dynasty Showcase Cards */}
              <section id="explore-section" className="space-y-8 pt-4">
                <div className="text-center space-y-2">
                  <h2 className="heading-serif text-2xl md:text-3xl font-extrabold text-white">Select a Dynasty to Explore</h2>
                  <p className="text-white/50 text-xs md:text-sm">Click on any card to dive deep into achievements, engineering, failures, and gallery.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                  {dynasties.map(dynasty => {
                    const cardMeta = DYNASTY_CARD_METADATA[dynasty.id];
                    if (!cardMeta) return null;
                    return (
                      <motion.div 
                        key={dynasty.id}
                        whileHover={{ y: -8 }}
                        onClick={() => {
                          setActiveView(dynasty.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`group relative rounded-3xl p-8 glass-panel border border-white/5 ${cardMeta.borderHover} transition-all duration-500 cursor-pointer shadow-xl flex flex-col justify-between min-h-[380px] bg-gradient-to-b ${cardMeta.gradient}`}
                      >
                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <span className="text-4xl">{cardMeta.emoji}</span>
                            <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${cardMeta.bgBadge}`}>
                              {cardMeta.crest}
                            </span>
                          </div>
                          <div className="space-y-2">
                            <h3 className={`text-2xl font-serif font-black text-white ${cardMeta.textHover} transition-colors uppercase`}>
                              {dynasty.name}
                            </h3>
                            <p className="text-xs text-white/50 italic">
                              {cardMeta.specialtyTitle}
                            </p>
                          </div>
                          <p className="text-xs md:text-sm text-white/70 leading-relaxed font-light">
                            {cardMeta.shortText}
                          </p>
                        </div>
                        <div className={`pt-6 flex items-center text-xs font-semibold ${cardMeta.colorText} transition-colors gap-1.5 uppercase tracking-wider`}>
                          Explore History <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </section>

              {/* Stats Showcase Section */}
              <section className="glass-panel rounded-3xl p-8 border border-white/10 bg-gradient-to-r from-slate-950 to-slate-900/50">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/5 text-center">
                  <div className="pt-6 lg:pt-0">
                    <span className="text-3xl md:text-4xl font-extrabold text-gold-500 font-mono block">2,000+</span>
                    <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider mt-1 block">Years of Reign</span>
                    <p className="text-xs text-white/40 max-w-[160px] mx-auto mt-2 leading-relaxed">Continuous dynastic presence from Sangam Era.</p>
                  </div>
                  <div className="pt-6 lg:pt-0 lg:pl-4">
                    <span className="text-3xl md:text-4xl font-extrabold text-gold-500 font-mono block">130k Tons</span>
                    <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider mt-1 block">Granite Construction</span>
                    <p className="text-xs text-white/40 max-w-[160px] mx-auto mt-2 leading-relaxed">Used at Thanjavur without any mortar or cement.</p>
                  </div>
                  <div className="pt-6 lg:pt-0 lg:pl-4">
                    <span className="text-3xl md:text-4xl font-extrabold text-gold-500 font-mono block">1025 CE</span>
                    <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider mt-1 block">Srivijaya Campaign</span>
                    <p className="text-xs text-white/40 max-w-[160px] mx-auto mt-2 leading-relaxed">Chola navy raided and secured Southeast Asian trade ports.</p>
                  </div>
                  <div className="pt-6 lg:pt-0 lg:pl-4">
                    <span className="text-3xl md:text-4xl font-extrabold text-gold-500 font-mono block">30 Wards</span>
                    <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider mt-1 block">Kudavolai Democracy</span>
                    <p className="text-xs text-white/40 max-w-[160px] mx-auto mt-2 leading-relaxed">Electoral division detail at Uttiramerur dated 919 CE.</p>
                  </div>
                </div>
              </section>

              {/* Quick Knowledge Callout Section */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-4">
                <div className="space-y-4">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-gold-500 flex items-center gap-1.5">
                    <Landmark className="w-4 h-4" /> Architectural Heritage
                  </span>
                  <h3 className="heading-serif text-2xl md:text-3xl font-extrabold text-white">
                    Pioneering Engineering & Stonework
                  </h3>
                  <p className="text-xs md:text-sm text-white/70 leading-relaxed font-light">
                    The structural achievements of the Tamil Dynasties include the <strong>Kallanai Dam (Grand Anicut)</strong>—constructed in the 2nd Century CE and still operational—and the towering vimanas of medieval temples built of granite interlocking blocks. 
                  </p>
                  <p className="text-xs md:text-sm text-white/70 leading-relaxed font-light">
                    These rulers were not just builders of religion, but master water resource engineers. They managed the seasonal Kaveri and Vaigai monsoons, transforming drought-prone deltas into highly fertile agricultural hubs that financed their expansive empires.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => setActiveView('chola')}
                      className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white rounded-lg transition-all"
                    >
                      See Engineering Marvels
                    </button>
                  </div>
                </div>

                {/* Styled illustration box representing historical timeline */}
                <div className="relative rounded-3xl p-8 glass-panel border border-white/10 bg-slate-900/30 overflow-hidden space-y-4 shadow-xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl" />
                  <h4 className="font-serif text-lg font-bold text-gold-300">The Dynastic Succession Timeline</h4>
                  <div className="space-y-3 relative z-10 text-xs">
                    <div className="flex items-start gap-4 border-l-2 border-amber-500/30 pl-4 py-1">
                      <span className="font-bold text-amber-400 font-mono">300 BCE – 1279 CE</span>
                      <div>
                        <strong className="text-white">Chola Empire Peak</strong>
                        <p className="text-white/50 text-[11px] mt-0.5">Subjugated South India and secured global ocean trade routes.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 border-l-2 border-blue-500/30 pl-4 py-1">
                      <span className="font-bold text-blue-400 font-mono">6th C. – 1345 CE</span>
                      <div>
                        <strong className="text-white">Second Pandyan Power</strong>
                        <p className="text-white/50 text-[11px] mt-0.5">Dismantled Chola rule and established Korkai pearl monopolies.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 border-l-2 border-emerald-500/30 pl-4 py-1">
                      <span className="font-bold text-emerald-400 font-mono">3rd C. BCE – 12th C.</span>
                      <div>
                        <strong className="text-white">Chera Spice Control</strong>
                        <p className="text-white/50 text-[11px] mt-0.5">Ruled modern Kerala, establishing trade treaties with Rome.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 border-l-2 border-purple-500/30 pl-4 py-1">
                      <span className="font-bold text-purple-400 font-mono">275 CE – 897 CE</span>
                      <div>
                        <strong className="text-white">Pallava Architecture & Script</strong>
                        <p className="text-white/50 text-[11px] mt-0.5">Pioneered Dravidian rock-cut temples, exporting culture and scripts to Southeast Asia.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 border-l-2 border-orange-500/30 pl-4 py-1">
                      <span className="font-bold text-orange-400 font-mono">1529 CE – 1736 CE</span>
                      <div>
                        <strong className="text-white">Nayak Renaissance</strong>
                        <p className="text-white/50 text-[11px] mt-0.5">Constructed mega-scale temple complexes, towers, and massive pillared halls in Madurai.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* B. DYNAMIC DYNASTY VIEW */}
          {activeDynastyData && (
            <motion.div
              key={activeView}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="mb-6">
                <button 
                  onClick={() => setActiveView('dashboard')}
                  className="text-xs uppercase font-bold tracking-widest text-gold-500 hover:text-gold-400 cursor-pointer flex items-center gap-1"
                >
                  ← Back to Dashboard
                </button>
              </div>
              <DynastyModule dynasty={activeDynastyData} />
            </motion.div>
          )}

          {/* C. GLOBAL GALLERY VIEW */}
          {activeView === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <button 
                  onClick={() => setActiveView('dashboard')}
                  className="text-xs uppercase font-bold tracking-widest text-gold-500 hover:text-gold-400 cursor-pointer flex items-center gap-1"
                >
                  ← Back to Dashboard
                </button>
                <h2 className="heading-serif text-3xl font-extrabold text-white">Media Gallery</h2>
                <p className="text-white/50 text-xs md:text-sm">
                  Explore high-resolution visual documentation and photographic artifacts of the major sites across the Chola, Pandya, Chera, Pallava, and Nayak dynasties.
                </p>
              </div>
              <MediaGallery />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Premium Footer */}
      <footer className="mt-20 border-t border-white/10 glass-panel py-10 text-xs text-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="heading-royal text-sm font-black text-white tracking-widest block">
                MUVENTHAR
              </span>
              <span className="text-[10px] text-white/40 block">
                The Tamil Dynasties Encyclopedia & Chronicles
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {dynasties.map(d => (
                <button
                  key={d.id}
                  onClick={() => {
                    setActiveView(d.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3 py-1 bg-white/5 rounded-md hover:bg-white/10 text-white/70 hover:text-white transition-colors capitalize text-[11px]"
                >
                  {d.name.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[1px] bg-white/5 w-full" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Tamil history, epigraphy, and architectural heritage.
            </p>
            <p>
              &copy; {new Date().getFullYear()} Muventhar Chronicles. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
