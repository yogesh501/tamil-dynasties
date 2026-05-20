import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Crown, Calendar, Landmark, AlertTriangle, Image as ImageIcon, 
  BookOpen, Info, ShieldAlert, Award, Compass, Sparkles
} from 'lucide-react';
import MediaGallery from './MediaGallery';

const DYNASTY_THEMES = {
  chola: {
    id: 'chola',
    primary: 'text-amber-500',
    primaryBg: 'bg-amber-500',
    primaryBorder: 'border-amber-500/20',
    accentText: 'text-amber-300',
    badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    bannerGradient: 'from-amber-950/40 via-red-950/10 to-slate-950/90',
    tabBorder: 'border-amber-500 text-amber-500 bg-amber-500/5',
    cardHover: 'hover:border-amber-500/40 shadow-amber-500/5',
    pillActive: 'bg-amber-500 text-slate-950 font-bold',
    bulletColor: 'bg-amber-500',
    emblemEmoji: '🐅'
  },
  pandya: {
    id: 'pandya',
    primary: 'text-blue-500',
    primaryBg: 'bg-blue-500',
    primaryBorder: 'border-blue-500/20',
    accentText: 'text-blue-300',
    badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    bannerGradient: 'from-blue-950/40 via-emerald-950/10 to-slate-950/90',
    tabBorder: 'border-blue-500 text-blue-500 bg-blue-500/5',
    cardHover: 'hover:border-blue-500/40 shadow-blue-500/5',
    pillActive: 'bg-blue-500 text-slate-950 font-bold',
    bulletColor: 'bg-blue-500',
    emblemEmoji: '🐟🐟'
  },
  chera: {
    id: 'chera',
    primary: 'text-emerald-500',
    primaryBg: 'bg-emerald-500',
    primaryBorder: 'border-emerald-500/20',
    accentText: 'text-emerald-300',
    badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    bannerGradient: 'from-emerald-950/40 via-amber-950/10 to-slate-950/90',
    tabBorder: 'border-emerald-500 text-emerald-500 bg-emerald-500/5',
    cardHover: 'hover:border-emerald-500/40 shadow-emerald-500/5',
    pillActive: 'bg-emerald-500 text-slate-950 font-bold',
    bulletColor: 'bg-emerald-500',
    emblemEmoji: '🏹'
  },
  pallava: {
    id: 'pallava',
    primary: 'text-purple-500',
    primaryBg: 'bg-purple-500',
    primaryBorder: 'border-purple-500/20',
    accentText: 'text-purple-300',
    badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    bannerGradient: 'from-purple-950/40 via-indigo-950/10 to-slate-950/90',
    tabBorder: 'border-purple-500 text-purple-500 bg-purple-500/5',
    cardHover: 'hover:border-purple-500/40 shadow-purple-500/5',
    pillActive: 'bg-purple-500 text-slate-950 font-bold',
    bulletColor: 'bg-purple-500',
    emblemEmoji: '🦁'
  },
  nayak: {
    id: 'nayak',
    primary: 'text-orange-500',
    primaryBg: 'bg-orange-500',
    primaryBorder: 'border-orange-500/20',
    accentText: 'text-orange-300',
    badge: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    bannerGradient: 'from-orange-950/40 via-amber-950/10 to-slate-950/90',
    tabBorder: 'border-orange-500 text-orange-500 bg-orange-500/5',
    cardHover: 'hover:border-orange-500/40 shadow-orange-500/5',
    pillActive: 'bg-orange-500 text-slate-950 font-bold',
    bulletColor: 'bg-orange-500',
    emblemEmoji: '🛡️'
  }
};

export default function DynastyModule({ dynasty }) {
  const [activeTab, setActiveTab] = useState('kings');
  const theme = DYNASTY_THEMES[dynasty.id] || DYNASTY_THEMES.chola;

  // Tabs structure
  const tabs = [
    { id: 'kings', name: 'Kings & Builds', icon: Crown },
    { id: 'specialty', name: 'Global Specialties', icon: Compass },
    { id: 'failures', name: 'Strategic Failures', icon: ShieldAlert },
    { id: 'gallery', name: 'Media Gallery', icon: ImageIcon }
  ];

  return (
    <div className="space-y-8">
      {/* Dynasty Showcase Banner */}
      <div className={`relative rounded-3xl p-6 md:p-10 border border-white/10 overflow-hidden bg-gradient-to-br ${theme.bannerGradient} shadow-2xl`}>
        {/* Decorative ambient light */}
        <div className={`absolute -right-20 -top-20 w-80 h-80 rounded-full ${theme.primaryBg} opacity-10 blur-3xl`} />
        
        {/* Upper metadata row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl md:text-4xl">{theme.emblemEmoji}</span>
              <h2 className="text-3xl md:text-5xl font-serif font-black tracking-wide text-white uppercase text-shadow-gold">
                {dynasty.name}
              </h2>
            </div>
            <p className="text-white/80 text-sm md:text-base max-w-2xl font-light leading-relaxed">
              Explore the historical lineage, monumental architectures, and geopolitical spheres of influence of the {dynasty.name}.
            </p>
          </div>
          
          <div className="flex flex-col gap-2 bg-slate-950/40 p-4 rounded-2xl border border-white/5 backdrop-blur-sm max-w-sm">
            <span className="text-[10px] text-gold-500 font-bold uppercase tracking-widest block">Dynasty Key</span>
            <span className="text-xs text-white/90 leading-relaxed font-light">
              {dynasty.name.split(" ")[0]} core records compiled from verified epigraphic archives.
            </span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none border-b border-white/10">
        <div className="flex space-x-1 w-full min-w-max">
          {tabs.map(tab => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 py-3.5 text-xs md:text-sm font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 rounded-t-xl cursor-pointer ${
                  isActive 
                    ? theme.tabBorder
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <TabIcon className={`w-4 h-4 ${isActive ? theme.primary : 'text-white/40'}`} />
                {tab.name}
                {isActive && (
                  <motion.div 
                    layoutId="activeTabBorder" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" 
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content Display */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {/* 1. KINGS & BUILDS */}
            {activeTab === 'kings' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dynasty.kings.map((king, idx) => (
                  <div 
                    key={idx} 
                    className={`group rounded-3xl p-6 md:p-8 glass-panel border border-white/5 ${theme.cardHover} transition-all duration-500 flex flex-col justify-between`}
                  >
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold block mb-1">Sovereign ruler</span>
                          <h3 className="text-xl md:text-2xl font-serif font-bold text-white group-hover:text-gold-300 transition-colors">
                            {king.name}
                          </h3>
                        </div>
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${theme.badge}`}>
                          <Calendar className="w-3.5 h-3.5" />
                          {king.period}
                        </div>
                      </div>
                      <div className="w-12 h-0.5 bg-gradient-to-r from-gold-500 to-transparent group-hover:w-24 transition-all duration-500" />
                      
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-white/40 flex items-center gap-1">
                            <Sparkles className={`w-3.5 h-3.5 ${theme.primary}`} /> Reign Specialty
                          </h4>
                          <p className="text-sm text-white/80 leading-relaxed font-light">
                            {king.specialty}
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-gold-500 flex items-center gap-1">
                            <Landmark className="w-3.5 h-3.5" /> Monument & Architectural Feat
                          </h4>
                          <p className="text-xs text-white/70 leading-relaxed font-light">
                            {king.built}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 2. GLOBAL SPECIALTIES */}
            {activeTab === 'specialty' && (
              <div className="space-y-6">
                <div className="rounded-3xl p-6 md:p-10 glass-panel border border-white/10 bg-gradient-to-br from-slate-900/30 to-slate-950/70 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl ${theme.primaryBg}/10 border ${theme.primaryBorder}`}>
                      <Compass className={`w-6 h-6 ${theme.primary}`} />
                    </div>
                    <div>
                      <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold block">Geopolitical Sphere</span>
                      <h3 className="text-xl md:text-3xl font-serif font-black text-white uppercase tracking-wider">
                        Worldwide & Continental Specialties
                      </h3>
                    </div>
                  </div>
                  
                  <div className="h-[1px] bg-white/5 w-full" />
                  
                  <p className="text-base md:text-lg text-white/90 leading-relaxed font-light">
                    {dynasty.global_specialty}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                      <span className="text-[10px] uppercase font-bold text-gold-500 tracking-wider">Global Reach</span>
                      <p className="text-xs text-white/60 leading-relaxed">
                        Establishing cross-oceanic trade treaties, naval control corridors, or cultural scripts inherited across Southeast Asia and the Greco-Roman world.
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                      <span className="text-[10px] uppercase font-bold text-gold-500 tracking-wider">Patronage</span>
                      <p className="text-xs text-white/60 leading-relaxed">
                        Fostering classical arts, literary Tamil Sangams, epigraphical law divisions, and colossal structures of unique granite and timber.
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                      <span className="text-[10px] uppercase font-bold text-gold-500 tracking-wider">Legacy</span>
                      <p className="text-xs text-white/60 leading-relaxed">
                        Consolidated wealth via pearl monopolies, black pepper trade, and tax structures remaining as physical evidence in modern South Asian history.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. STRATEGIC FAILURES */}
            {activeTab === 'failures' && (
              <div className="space-y-6">
                <div className="p-5 md:p-6 rounded-2xl border border-red-500/20 bg-red-950/20 flex items-start gap-4">
                  <AlertTriangle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-red-400 font-bold text-sm uppercase tracking-wider">
                      Critical Historical Analysis
                    </h4>
                    <p className="text-xs text-white/60 leading-relaxed mt-1">
                      No empire is immune to strategic boundaries. This analysis details the succession wars, over-extensions, and local administrative fragmentations that contributed to the eventual decline of this sovereign.
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl p-6 md:p-8 bg-gradient-to-br from-slate-950 via-slate-950 to-red-950/10 border border-red-500/10 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-2xl" />

                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-red-400/60 font-bold">Primary Downfall Factors</span>
                        <h3 className="text-base md:text-lg font-serif font-bold text-white">
                          Strategic Collapse & Sunset
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm md:text-base text-white/80 leading-relaxed font-light border-l-2 border-red-500/20 pl-4 mt-2">
                      {dynasty.strategic_failures}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 4. GALLERY */}
            {activeTab === 'gallery' && (
              <div className="space-y-4">
                <div className="pb-4">
                  <h3 className="text-lg font-serif font-semibold text-white">
                    Monuments & Visual Archives for the {dynasty.name}
                  </h3>
                  <p className="text-xs text-white/50">
                    Showing high-resolution photographic documentation and archaeological assets.
                  </p>
                </div>
                <MediaGallery dynastyId={dynasty.id} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
