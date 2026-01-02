
import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User as UserIcon, ShieldAlert, Store, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Role } from '../types';

interface LoginFormProps {
  role: Role;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
}

const BaseLogin: React.FC<LoginFormProps> = ({ role, title, subtitle, icon }) => {
  const { setUser, registeredUsers, t } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validasi akun di database lokal
    const foundUser = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      setError(t.auth.userNotFound);
      return;
    }

    if (foundUser.role !== role) {
      setError(`Account registered as ${foundUser.role}, not ${role}.`);
      return;
    }

    // Verifikasi kata sandi (pencocokan string langsung untuk prototype ini)
    if (foundUser.password && foundUser.password !== password) {
      setError(t.auth.loginError);
      return;
    }

    setUser(foundUser);
    
    if (role === 'seller') window.location.hash = '#/seller/dashboard';
    else if (role === 'admin') window.location.hash = '#/admin/dashboard';
    else window.location.hash = '#/';
  };

  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const roleTitle = role === 'admin' ? t.auth.admin : role === 'seller' ? t.auth.seller : t.auth.customer;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl animate-page-reveal">
        <div className="text-center mb-10 flex flex-col items-center gap-4">
          {icon && (
            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600 mb-2">
              {icon}
            </div>
          )}
          <h1 className="text-3xl font-black tracking-tight">{title}</h1>
          <p className="text-zinc-500 font-light">{subtitle}</p>
        </div>
        
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-center gap-3 text-red-600 text-sm animate-wow">
            <AlertCircle size={18} />
            {error}
          </div>
        )}
        
        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium ml-1">{t.auth.emailLabel}</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="name@email.com"
                className="w-full pl-12 pr-4 py-3 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium ml-1">{t.auth.passLabel}</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type={showPassword ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-12 py-3 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              />
              <button 
                type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          
          <button type="submit" className={`w-full py-4 rounded-2xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98] mt-4 ${
            role === 'admin' ? 'bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950' : 
            role === 'seller' ? 'bg-blue-600 text-white' : 
            'bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950'
          }`}>
            {t.auth.loginAs} {roleTitle}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-zinc-100 dark:border-zinc-800 flex flex-col gap-4 text-center">
          {role === 'customer' && (
            <p className="text-sm text-zinc-500">
              {t.auth.noAccount} <a href="#/register" onClick={navigateTo('#/register')} className="text-blue-600 font-bold hover:underline">{t.nav.register}</a>
            </p>
          )}
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-widest text-zinc-400">
            {role !== 'customer' && <a href="#/login" onClick={navigateTo('#/login')} className="hover:text-blue-600 transition-colors">{t.auth.customer} Login</a>}
            {role !== 'seller' && <a href="#/seller/login" onClick={navigateTo('#/seller/login')} className="hover:text-blue-600 transition-colors">{t.auth.sellerHub}</a>}
            {role !== 'admin' && <a href="#/admin/login" onClick={navigateTo('#/admin/login')} className="hover:text-blue-600 transition-colors">{t.auth.adminControl}</a>}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Login: React.FC = () => {
  const { t } = useAppContext();
  return (
    <BaseLogin 
      role="customer" 
      title={t.auth.welcome} 
      subtitle={t.auth.loginSub} 
    />
  );
};

export const SellerLogin: React.FC = () => {
  const { t } = useAppContext();
  return (
    <BaseLogin 
      role="seller" 
      title={t.auth.sellerHub} 
      subtitle={t.auth.manageBusiness} 
      icon={<Store size={32} />}
    />
  );
};

export const AdminLogin: React.FC = () => {
  const { t } = useAppContext();
  return (
    <BaseLogin 
      role="admin" 
      title={t.auth.adminControl} 
      subtitle={t.auth.systemPortal} 
      icon={<ShieldAlert size={32} />}
    />
  );
};

export const Register: React.FC = () => {
  const { setUser, addRegisteredUser, registeredUsers, t } = useAppContext();
  const [role, setRole] = useState<Role>('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Cek duplikasi email
    const exists = registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      setError(t.auth.alreadyExists);
      return;
    }

    const newUser = { 
      id: 'u' + Math.random().toString(36).substr(2, 9), 
      name, 
      email, 
      role, 
      password 
    };
    
    // Tambah ke database lokal
    addRegisteredUser(newUser);
    
    // Auto login setelah daftar
    setUser(newUser);
    
    window.location.hash = role === 'seller' ? '#/seller/dashboard' : '#/';
  };

  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl animate-page-reveal">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black tracking-tight mb-2">{t.auth.createAccount}</h1>
          <p className="text-zinc-500 font-light">{t.auth.registerSub}</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-center gap-3 text-red-600 text-sm animate-wow">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <div className="flex gap-2 p-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-2xl mb-8">
          {(['customer', 'seller'] as Role[]).map(r => (
            <button 
              key={r} 
              type="button"
              onClick={() => setRole(r)}
              className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${role === r ? 'bg-white dark:bg-zinc-700 shadow-md scale-100' : 'text-zinc-400 scale-95 opacity-60'}`}
            >
              {r === 'customer' ? t.auth.customer : t.auth.seller}
            </button>
          ))}
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium ml-1">{t.auth.nameLabel}</label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type="text" required value={name} onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-12 pr-4 py-3 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium ml-1">{t.auth.emailLabel}</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full pl-12 pr-4 py-3 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium ml-1">{t.auth.passLabel}</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-12 py-3 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
              />
              <button 
                type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all hover:scale-[1.02] active:scale-[0.98] mt-4 shadow-lg shadow-blue-500/20">
            {t.nav.register} {role === 'customer' ? t.auth.customer : t.auth.seller}
          </button>
        </form>
        
        <div className="mt-10 pt-8 border-t border-zinc-100 dark:border-zinc-800 text-center">
          <p className="text-sm text-zinc-500">
            {t.auth.haveAccount} <a href="#/login" onClick={navigateTo('#/login')} className="text-blue-600 font-bold hover:underline">{t.nav.login}</a>
          </p>
        </div>
      </div>
    </div>
  );
};
