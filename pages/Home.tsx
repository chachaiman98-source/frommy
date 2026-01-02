
import React, { useState, useEffect } from 'react';
import { ArrowRight, Box, Zap, ShieldCheck, X, Sparkles, Layout, Play, Monitor, Wind, Shield, BrainCircuit } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { CategoryDetail } from '../types';

const Home: React.FC = () => {
  const { products, siteSettings, t } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<CategoryDetail | null>(null);
  const [activeSlashIdx, setActiveSlashIdx] = useState<number | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [aiAnalysisVisible, setAiAnalysisVisible] = useState(false);
  
  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const handleCategoryClick = (cat: CategoryDetail, idx: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveSlashIdx(idx);
    setTimeout(() => {
      setActiveSlashIdx(null);
      setSelectedCategory(cat);
    }, 600);
  };

  const latestProducts = [...products].reverse().slice(0, 4);

  useEffect(() => {
    if (isVideoOpen) {
      const timer = setTimeout(() => setAiAnalysisVisible(true), 1200);
      return () => clearTimeout(timer);
    } else {
      setAiAnalysisVisible(false);
    }
  }, [isVideoOpen]);

  return (
    <div className="flex flex-col gap-20 pb-20 overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-500">
      {/* Hero Section - Dioptimalkan tingginya menjadi 55vh */}
      <section className="relative h-[55vh] flex items-center justify-center overflow-hidden bg-black text-white">
        <div className="absolute inset-0 opacity-60">
           {siteSettings.promoVideoUrl && siteSettings.promoVideoUrl.startsWith('data:video') ? (
             <video 
               src={siteSettings.promoVideoUrl} 
               autoPlay 
               loop 
               muted 
               playsInline 
               className="w-full h-full object-cover"
             />
           ) : (
             <img 
               src={siteSettings.heroImage} 
               className="w-full h-full object-cover animate-bg-pan" 
               alt="Hero" 
             />
           )}
           <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-black/70"></div>
        </div>
        <div className="relative z-10 text-center flex flex-col items-center gap-4 px-4">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter opacity-0 animate-fly-down drop-shadow-2xl italic">
            {t.home.heroTitle}
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 max-w-xl font-light opacity-0 animate-fly-up [animation-delay:300ms]">
            {t.home.heroSub}
          </p>
          <div className="flex gap-4 opacity-0 animate-fly-up [animation-delay:600ms] mt-4">
            <a href="#/products" onClick={navigateTo('#/products')} className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest transition-all glow-on-hover active:scale-95 group shadow-2xl shadow-blue-500/20">
              {t.home.shopNow} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform ml-2" />
            </a>
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="px-10 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md rounded-2xl font-black uppercase text-xs tracking-widest transition-all border border-white/20 flex items-center gap-2"
            >
              <Play size={16} className="fill-white" /> {t.language === 'id' ? 'Tonton Film' : 'Watch Film'}
            </button>
          </div>
        </div>
      </section>

      {/* Video Modal - "Terpaku" pada video dengan tombol X dekat */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/98 backdrop-blur-3xl animate-page-reveal">
          <div className="relative w-full max-w-4xl flex flex-col gap-4 animate-fly-up">
            {/* Tombol Silang - Sangat dekat dengan bingkai video sesuai permintaan */}
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute -top-12 right-0 p-3 text-zinc-400 hover:text-white transition-all z-[2100] flex items-center gap-2 group"
            >
              <span className="text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Tutup</span>
              <X size={28} />
            </button>
            
            <div className="aspect-video rounded-[2.5rem] overflow-hidden shadow-[0_0_120px_rgba(37,99,235,0.4)] border border-white/10 relative bg-zinc-900 max-h-[75vh] group transition-all duration-1000 transform hover:scale-[1.01] hover:shadow-blue-500/60">
              {siteSettings.promoVideoUrl ? (
                <video 
                  src={siteSettings.promoVideoUrl} 
                  autoPlay 
                  controls 
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-500 font-black uppercase tracking-widest">
                   No Video Available
                </div>
              )}
            </div>

            <div className={`p-4 bg-blue-600/10 backdrop-blur-xl rounded-[1.5rem] border border-blue-500/30 transition-all duration-1000 transform ${aiAnalysisVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <p className="text-zinc-400 text-[10px] font-black uppercase tracking-widest text-center italic leading-relaxed">
                {t.language === 'id' 
                  ? "Neural Engine: Menampilkan masa depan komputasi spasial berkualitas tinggi."
                  : "Neural Engine: Showcasing the future of high-end spatial computing."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Innovation Hub Section */}
      <section className="container mx-auto px-4 py-10 flex flex-col gap-24">
        <div className="text-center flex flex-col items-center gap-3 mb-4">
           <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px]">Innovation Hub</span>
           <h2 className="text-4xl md:text-6xl font-black tracking-tighter">Teknologi Vision.</h2>
        </div>

        {/* VR Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6 animate-fly-up">
            <h3 className="text-4xl font-black tracking-tight leading-none italic">01. Virtual Reality</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg font-light leading-relaxed">
              Dilengkapi dengan layar **Micro-OLED** yang memiliki 23 juta piksel. Teknologi ini memungkinkan Anda melihat dunia digital dengan ketajaman luar biasa.
            </p>
            <div className="flex gap-4">
               <div className="p-5 bg-zinc-100 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex-1">
                  <p className="text-2xl font-black text-blue-600">4K+</p>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Resolution</p>
               </div>
               <div className="p-5 bg-zinc-100 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex-1">
                  <p className="text-2xl font-black text-blue-600">12ms</p>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Latency</p>
               </div>
            </div>
          </div>
          <div className="rounded-[3rem] overflow-hidden shadow-2xl bg-zinc-900 border border-white/5 group relative h-[400px]">
             <img 
               src={siteSettings.vrAnimationUrl} 
               className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
               alt="VR Tech" 
               onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=2070'; }}
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
          </div>
        </div>

        {/* Cycling Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-[3rem] overflow-hidden shadow-2xl bg-zinc-900 border border-white/5 order-2 lg:order-1 group relative h-[400px]">
             <img 
               src={siteSettings.cyclingAnimationUrl} 
               className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
               alt="Cycling Tech" 
               onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1534146789009-76ed50482871?q=80&w=2070'; }}
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
          </div>
          <div className="flex flex-col gap-6 animate-fly-up order-1 lg:order-2">
            <h3 className="text-4xl font-black tracking-tight leading-none italic">02. Cycling Aero</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg font-light leading-relaxed">
              Lensa **Polarized X-Stream** kami memfilter silau hingga 99.9%. Dirancang untuk atlet yang membutuhkan visibilitas kontras tinggi di medan yang berubah-ubah.
            </p>
            <div className="flex gap-4">
               <div className="p-5 bg-zinc-100 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex-1">
                  <p className="text-2xl font-black text-red-600">TR90</p>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Material</p>
               </div>
               <div className="p-5 bg-zinc-100 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex-1">
                  <p className="text-2xl font-black text-red-600">UV400</p>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Protection</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid - Margin Adjusted */}
      <div className="container mx-auto px-4 -mt-16 relative z-20">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-container">
          {siteSettings.categories.map((cat, idx) => (
            <div 
              key={idx} 
              onClick={handleCategoryClick(cat, idx)}
              className="group relative h-[500px] overflow-hidden rounded-[3rem] bg-zinc-900 shadow-2xl border border-zinc-800/50 cursor-pointer opacity-0 animate-fly-up active:scale-[0.98] transition-all duration-300"
              style={{ animationDelay: `${800 + (idx * 200)}ms` }}
            >
              <div className={`absolute inset-0 z-30 pointer-events-none ${activeSlashIdx === idx ? 'animate-slash-run' : 'opacity-0'}`}
                style={{ 
                  background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6), transparent)',
                  width: '100%',
                  height: '100%'
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10"></div>
              <img src={cat.img} className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-70" alt={cat.title} />
              <div className="absolute inset-0 flex flex-col justify-end p-10 text-white z-20">
                <h3 className="text-4xl font-black tracking-tighter leading-none mb-4 italic">{cat.title}</h3>
                <p className="flex items-center gap-2 font-black text-[10px] uppercase tracking-[0.3em] text-zinc-400 group-hover:text-blue-500 transition-colors">
                  JELAJAHI <ArrowRight size={16} />
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>

      {/* Latest Products Section */}
      <section className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px]">New Arrivals</span>
            <h2 className="text-4xl font-black tracking-tighter">Koleksi Terbaru.</h2>
          </div>
          <a href="#/products" onClick={navigateTo('#/products')} className="flex items-center gap-2 text-zinc-500 hover:text-blue-600 font-black uppercase text-[10px] tracking-widest transition-all group">
            Lihat Semua <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform ml-2" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {latestProducts.map((p, idx) => (
            <div 
              key={p.id}
              onClick={() => window.location.hash = `#/product/${p.id}`}
              className="group flex flex-col gap-4 bg-white dark:bg-zinc-900 p-5 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 hover:shadow-2xl transition-all cursor-none opacity-0 animate-fly-up"
              style={{ animationDelay: `${1200 + (idx * 150)}ms` }}
            >
              <div className="relative h-60 overflow-hidden rounded-[2rem] bg-zinc-50 dark:bg-zinc-800">
                <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={p.name} />
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest text-white border border-white/10">
                  {p.category}
                </div>
              </div>
              <div className="px-1">
                <h4 className="font-black text-xl group-hover:text-blue-600 transition-colors line-clamp-1">{p.name}</h4>
                <p className="text-2xl font-light text-blue-600 mt-2">Rp {p.price.toLocaleString('id-ID')}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
