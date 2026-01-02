
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { 
  X, Trash2, Check, DollarSign, ShoppingBag, 
  Users, Layers, Plus, Ban, CheckCircle, Video, Upload, 
  BarChart3, Shield, Mail, PackageCheck, UserCircle, Store
} from 'lucide-react';
import { Product, LensType, GlassCategory, Order, User } from '../types';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

// --- SELLER DASHBOARD ---
export const SellerDashboard: React.FC = () => {
  const { products, setProducts, orders, user, siteSettings, updateSiteSettings, updateOrderStatus } = useAppContext();
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'finance' | 'settings'>('products');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isUpdatingBranding, setIsUpdatingBranding] = useState(false);
  
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Vision Original' as GlassCategory,
    brand: 'Vision',
    stock: '',
    image: '',
    lensType: ['normal'] as LensType[]
  });

  const [localVideoUrl, setLocalVideoUrl] = useState(siteSettings.promoVideoUrl);
  const [localVrAnim, setLocalVrAnim] = useState(siteSettings.vrAnimationUrl);

  const sellerProducts = useMemo(() => 
    products.filter(p => p.sellerId === user?.id || p.sellerId === 'seller1' || p.sellerId === 'u2'),
    [products, user]
  );
  
  const sellerOrders = useMemo(() => 
    orders.filter(o => o.sellerId === user?.id || o.sellerId === 'seller1' || o.sellerId === 'u2'),
    [orders, user]
  );

  const stats = useMemo(() => {
    const totalRevenue = sellerOrders.filter(o => o.status === 'selesai').reduce((a, b) => a + b.total, 0);
    const pendingOrders = sellerOrders.filter(o => o.status === 'pending' || o.status === 'diproses').length;
    return { revenue: totalRevenue, pending: pendingOrders, totalOrders: sellerOrders.length };
  }, [sellerOrders]);

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        alert("Ukuran video terlalu besar. Maksimal 8MB agar sistem penyimpanan browser tidak error.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => setLocalVideoUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = parseInt(productForm.price.replace(/\D/g, '')) || 0;
    const numericStock = parseInt(productForm.stock.replace(/\D/g, '')) || 0;

    if (editingProductId) {
      setProducts(prev => prev.map(p => p.id === editingProductId ? { 
        ...p, name: productForm.name, description: productForm.description, 
        price: numericPrice, category: productForm.category, stock: numericStock, 
        image: productForm.image, lensType: productForm.lensType 
      } : p));
    } else {
      const newProduct: Product = { 
        id: 'p' + Math.random().toString(36).substr(2, 9), 
        name: productForm.name, description: productForm.description || 'Premium engineered eyewear.', 
        price: numericPrice, category: productForm.category, brand: 'Vision', 
        stock: numericStock, image: productForm.image, lensType: productForm.lensType, 
        sellerId: user?.id || 'u2' 
      };
      setProducts(prev => [newProduct, ...prev]);
    }
    setIsModalOpen(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const saveBranding = () => {
    setIsUpdatingBranding(true);
    updateSiteSettings({ ...siteSettings, promoVideoUrl: localVideoUrl, vrAnimationUrl: localVrAnim });
    setTimeout(() => {
      setIsUpdatingBranding(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }, 800);
  };

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col gap-10 bg-black min-h-screen animate-page-reveal">
      {showSuccess && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[2000] bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl animate-fly-down">
          Berhasil Diperbarui
        </div>
      )}

      <div className="flex flex-col xl:flex-row justify-between items-start gap-8">
        <div className="flex items-center gap-6">
           <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_15px_#0071e3]"></div>
           </div>
           <div>
              <h1 className="text-4xl md:text-5xl font-black text-white uppercase italic">Seller Studio</h1>
              <p className="text-zinc-500 font-bold text-xs uppercase tracking-widest mt-1">Management Portal</p>
           </div>
        </div>

        <div className="flex bg-zinc-900/60 p-1.5 rounded-[2rem] border border-zinc-800 overflow-hidden w-full xl:w-auto shadow-2xl">
           {(['products', 'orders', 'finance', 'settings'] as const).map(t => (
             <button key={t} onClick={() => setActiveTab(t)} className={`flex-1 xl:flex-none px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-white text-black shadow-lg' : 'text-zinc-500 hover:text-white'}`}>
               {t === 'settings' ? 'Branding' : t === 'finance' ? 'Keuangan' : t === 'orders' ? 'Pesanan' : 'Katalog'}
             </button>
           ))}
        </div>
      </div>

      {activeTab === 'products' && (
        <div className="flex flex-col gap-8 animate-fly-up">
           <div className="flex justify-between items-center border-b border-zinc-800 pb-6">
              <h2 className="text-2xl font-black text-white uppercase italic">Inventaris Unit</h2>
              <button onClick={() => { setEditingProductId(null); setIsModalOpen(true); }} className="px-8 py-4 bg-blue-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-600/20">
                Tambah Produk <Plus size={16} />
              </button>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sellerProducts.map(p => (
                 <div key={p.id} className="p-5 bg-zinc-900/40 rounded-[2.5rem] border border-zinc-800 group hover:border-blue-500/30 transition-all">
                    <img src={p.image} className="w-full aspect-square object-cover rounded-[1.8rem] mb-4 bg-black" alt={p.name} />
                    <h4 className="font-black text-white truncate">{p.name}</h4>
                    <p className="text-blue-500 font-black mt-1">Rp {p.price.toLocaleString('id-ID')}</p>
                    <div className="flex gap-2 mt-6">
                       <button onClick={() => { setEditingProductId(p.id); setProductForm({ ...p, price: p.price.toString(), stock: p.stock.toString() }); setIsModalOpen(true); }} className="flex-1 py-3 bg-zinc-800 text-white rounded-xl font-black text-[9px] uppercase">Edit</button>
                       <button onClick={() => setProducts(products.filter(x => x.id !== p.id))} className="p-3 text-red-500 bg-red-500/10 rounded-xl"><Trash2 size={16} /></button>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'finance' && (
        <div className="p-10 bg-zinc-900/40 rounded-[3.5rem] border border-zinc-800 shadow-2xl flex flex-col gap-10 animate-fly-up">
           <div className="flex flex-col gap-2">
              <p className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Saldo Penjualan</p>
              <h2 className="text-6xl font-black text-white tracking-tighter">Rp {stats.revenue.toLocaleString('id-ID')}</h2>
           </div>
           <div className="h-64 w-full bg-zinc-950/50 rounded-3xl p-4">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={[{n: 'S', v: 4000}, {n: 'S', v: 3000}, {n: 'R', v: 5000}, {n: 'K', v: 2780}, {n: 'J', v: 1890}, {n: 'S', v: 2390}, {n: 'M', v: 3490}]}>
                    <Area type="monotone" dataKey="v" stroke="#0071e3" fill="#0071e320" strokeWidth={4} />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="p-10 bg-zinc-900/40 rounded-[3.5rem] border border-zinc-800 flex flex-col gap-8 animate-fly-up">
           <h3 className="text-2xl font-black text-white uppercase italic">Studio Branding</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-4">
                 <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Video Utama (MP4)</label>
                 <label className="flex items-center justify-center gap-3 w-full py-6 rounded-2xl bg-black border-2 border-dashed border-zinc-800 text-white font-black cursor-pointer hover:border-blue-600 transition-all">
                    <Video size={18} /> <span className="text-[10px] uppercase">Pilih File</span>
                    <input type="file" accept="video/*" onChange={handleVideoUpload} className="hidden" />
                 </label>
                 {localVideoUrl && (
                   <div className="mt-2 aspect-video rounded-2xl overflow-hidden border border-zinc-800 bg-black">
                      <video key={localVideoUrl} src={localVideoUrl} className="w-full h-full object-contain" controls muted />
                   </div>
                 )}
              </div>
              <div className="flex flex-col gap-4">
                 <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Animasi VR (URL GIF)</label>
                 <input type="text" value={localVrAnim} onChange={e => setLocalVrAnim(e.target.value)} className="w-full px-6 py-5 rounded-2xl bg-black border border-zinc-800 text-white font-bold text-xs" />
              </div>
           </div>
           <button onClick={saveBranding} disabled={isUpdatingBranding} className="w-full py-6 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl active:scale-95 transition-all">
              {isUpdatingBranding ? 'MENERBITKAN...' : 'SIMPAN PERUBAHAN BRANDING'}
           </button>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/95 backdrop-blur-3xl">
          <div className="bg-[#0c0c0c] w-full max-w-lg rounded-[2.5rem] border border-zinc-800 overflow-hidden">
            <div className="p-8 flex justify-between items-center border-b border-zinc-800">
              <h2 className="text-2xl font-black text-white uppercase italic">{editingProductId ? 'Edit Unit' : 'Unit Baru'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-zinc-500 hover:text-white"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-6">
              <input required value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} className="w-full px-6 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-bold" placeholder="Nama Produk" />
              <input required value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} className="w-full px-6 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-bold" placeholder="URL Foto Produk" />
              <div className="grid grid-cols-2 gap-4">
                 <input required value={productForm.price} onChange={e => setProductForm({...productForm, price: e.target.value})} className="w-full px-6 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-bold" placeholder="Harga" />
                 <input required value={productForm.stock} onChange={e => setProductForm({...productForm, stock: e.target.value})} className="w-full px-6 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-bold" placeholder="Stok" />
              </div>
              <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest">Terbitkan</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- ADMIN DASHBOARD (RESTORED & COMPLETE) ---
export const AdminDashboard: React.FC = () => {
  const { products, setProducts, orders, registeredUsers, setRegisteredUsers, siteSettings, updateSiteSettings, updateOrderStatus } = useAppContext();
  const [activeTab, setActiveTab] = useState<'overview' | 'catalog' | 'orders' | 'users' | 'media'>('overview');
  const [localMasterVideo, setLocalMasterVideo] = useState(siteSettings.promoVideoUrl);

  const totalRevenue = useMemo(() => orders.filter(o => o.status === 'selesai').reduce((a, b) => a + b.total, 0), [orders]);

  const toggleUserBlock = (targetId: string) => {
    setRegisteredUsers(prev => prev.map(u => u.id === targetId ? { ...u, isBlocked: !u.isBlocked } : u));
  };

  const handleAdminVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      if (f.size > 8 * 1024 * 1024) return alert("Video Master terlalu besar (Maks 8MB).");
      const r = new FileReader();
      r.onloadend = () => setLocalMasterVideo(r.result as string);
      r.readAsDataURL(f);
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 p-6 md:p-12 animate-page-reveal">
      {/* Header Admin */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-10 mb-16">
        <div className="flex items-center gap-6">
           <div className="w-16 h-16 bg-blue-600 rounded-[2rem] flex items-center justify-center text-white shadow-2xl">
              <Shield size={32} />
           </div>
           <div>
              <h1 className="text-5xl font-black uppercase tracking-tighter italic">Vision Admin</h1>
              <p className="text-zinc-500 font-black uppercase text-[10px] tracking-[0.4em] mt-2">Platform Infrastructure</p>
           </div>
        </div>

        {/* Tab Navigation Admin */}
        <div className="flex bg-zinc-900/60 p-1.5 rounded-[2.5rem] border border-zinc-800 shadow-2xl overflow-x-auto w-full lg:w-auto hide-scrollbar">
           {[
             { id: 'overview', label: 'Analitik', icon: BarChart3 },
             { id: 'catalog', label: 'Katalog', icon: Layers },
             { id: 'orders', label: 'Pesanan', icon: ShoppingBag },
             { id: 'users', label: 'Pengguna', icon: Users },
             { id: 'media', label: 'Media Situs', icon: Video }
           ].map(t => (
             <button key={t.id} onClick={() => setActiveTab(t.id as any)} className={`flex items-center gap-2.5 px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === t.id ? 'bg-white text-black' : 'text-zinc-500 hover:text-white'}`}>
               <t.icon size={14} /> {t.label}
             </button>
           ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fly-up">
           {[
             { label: 'Platform Revenue', val: `Rp ${totalRevenue.toLocaleString('id-ID')}`, icon: DollarSign },
             { label: 'Active Units', val: products.length, icon: Layers },
             { label: 'System Orders', val: orders.length, icon: PackageCheck },
             { label: 'Registered Users', val: registeredUsers.length, icon: UserCircle }
           ].map((s, i) => (
             <div key={i} className="p-8 bg-zinc-900/40 rounded-[3rem] border border-zinc-800 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center text-blue-500"><s.icon size={24} /></div>
                <div><p className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">{s.label}</p><p className="text-3xl font-black text-white tracking-tighter mt-1">{s.val}</p></div>
             </div>
           ))}
        </div>
      )}

      {activeTab === 'catalog' && (
        <div className="flex flex-col gap-8 animate-fly-up">
           <h2 className="text-3xl font-black uppercase italic border-b border-zinc-800 pb-6">Global Catalog Audit</h2>
           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead className="text-[10px] font-black uppercase text-zinc-500 border-b border-zinc-800">
                    <tr><th className="py-6 px-4">Info Produk</th><th className="py-6 px-4">Kategori</th><th className="py-6 px-4">Harga</th><th className="py-6 px-4 text-right">Aksi</th></tr>
                 </thead>
                 <tbody className="divide-y divide-zinc-800/50">
                    {products.map(p => (
                       <tr key={p.id} className="hover:bg-zinc-900/30 transition-colors">
                          <td className="py-6 px-4 font-black flex items-center gap-4"><img src={p.image} className="w-10 h-10 rounded-lg object-cover" /> {p.name}</td>
                          <td className="py-6 px-4 text-xs font-bold text-zinc-400">{p.category}</td>
                          <td className="py-6 px-4 font-black text-blue-500">Rp {p.price.toLocaleString('id-ID')}</td>
                          <td className="py-6 px-4 text-right"><button onClick={() => setProducts(products.filter(x => x.id !== p.id))} className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-all"><Trash2 size={16} /></button></td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="flex flex-col gap-6 animate-fly-up">
           <h2 className="text-3xl font-black uppercase italic border-b border-zinc-800 pb-6">Antrean Transaksi Global</h2>
           {orders.map(o => (
             <div key={o.id} className="p-8 bg-zinc-900/30 rounded-[2.5rem] border border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-6">
                   <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center text-blue-500 border border-zinc-800"><ShoppingBag size={24} /></div>
                   <div><span className="text-xl font-black text-white">Order #{o.id}</span><p className="text-[10px] font-black uppercase text-zinc-500 mt-1">Status: {o.status} • Rp {o.total.toLocaleString('id-ID')}</p></div>
                </div>
                <div className="flex gap-3">
                   {o.status === 'pending' && <button onClick={() => updateOrderStatus(o.id, 'diproses')} className="px-6 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase">Verifikasi Pembayaran</button>}
                   {o.status === 'diproses' && <button onClick={() => updateOrderStatus(o.id, 'selesai')} className="px-6 py-3 bg-white text-black rounded-xl text-[10px] font-black uppercase">Selesaikan</button>}
                </div>
             </div>
           ))}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="flex flex-col gap-8 animate-fly-up">
           <h2 className="text-3xl font-black uppercase italic border-b border-zinc-800 pb-6">Keamanan Pengguna</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {registeredUsers.map(u => (
                 <div key={u.id} className={`p-8 bg-zinc-900/30 rounded-[3rem] border transition-all ${u.isBlocked ? 'border-red-900/50 bg-red-950/10' : 'border-zinc-800'}`}>
                    <div className="flex items-center gap-5 mb-6">
                       <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-black ${u.isBlocked ? 'bg-red-600' : 'bg-blue-600'}`}>{u.name[0]}</div>
                       <div><h4 className="font-black text-lg text-white">{u.name}</h4><span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{u.role}</span></div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-black/50 rounded-2xl border border-zinc-800 mb-6 overflow-hidden">
                       <Mail size={14} className="text-zinc-500" /><span className="text-[10px] truncate text-zinc-400">{u.email}</span>
                    </div>
                    <button onClick={() => toggleUserBlock(u.id)} className={`w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${u.isBlocked ? 'bg-green-600 text-white' : 'bg-zinc-800 text-white hover:bg-red-600'}`}>
                       {u.isBlocked ? <CheckCircle size={14} /> : <Ban size={14} />}
                       {u.isBlocked ? 'Buka Blokir' : 'Blokir Pengguna'}
                    </button>
                 </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'media' && (
        <div className="max-w-3xl animate-fly-up p-12 bg-zinc-900/40 rounded-[4rem] border border-zinc-800 flex flex-col gap-10">
           <h3 className="text-3xl font-black uppercase italic">Master Promo Media</h3>
           <label className="flex flex-col items-center justify-center gap-4 w-full h-40 rounded-[2rem] bg-black border-2 border-dashed border-zinc-800 text-white font-black cursor-pointer hover:border-blue-600 transition-all">
              <Upload size={24} /> <span className="text-[11px] uppercase tracking-widest">Ganti Video Global Situs</span>
              <input type="file" accept="video/*" onChange={handleAdminVideoChange} className="hidden" />
           </label>
           {localMasterVideo && (
             <div className="aspect-video rounded-[3rem] overflow-hidden border border-zinc-800 bg-black shadow-2xl">
                <video key={localMasterVideo} src={localMasterVideo} className="w-full h-full object-contain" controls muted />
             </div>
           )}
           <button onClick={() => { updateSiteSettings({...siteSettings, promoVideoUrl: localMasterVideo}); alert("Media Berhasil Diperbarui Secara Global!"); }} className="py-6 bg-blue-600 text-white rounded-[2rem] font-black uppercase text-xs tracking-widest shadow-xl">Update Master Media</button>
        </div>
      )}
    </div>
  );
};
