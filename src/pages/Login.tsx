import React from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { motion } from 'motion/react';
import { Globe, Shield, Lock } from 'lucide-react';

export const Login = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  if (loading) return null;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl aspect-square bg-yellow-500/5 blur-[120px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-[#0a0a0a] border border-white/5 rounded-[40px] p-8 md:p-12 text-center shadow-2xl">
          <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-yellow-500/20">
            <Globe className="w-8 h-8 text-black" />
          </div>
          
          <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-4">Welcome to WHS</h1>
          <p className="text-gray-500 mb-10 font-medium">
            Sign in to access your dashboard, track orders, and explore AI tools.
          </p>

          <button
            onClick={handleGoogleLogin}
            className="w-full py-4 bg-white text-black font-bold rounded-full flex items-center justify-center gap-3 hover:bg-gray-100 transition-all hover:scale-[1.02] active:scale-[0.98] mb-8"
          >
            <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
            Continue with Google
          </button>

          <div className="space-y-4 pt-8 border-t border-white/5">
            <div className="flex items-center gap-3 text-left text-xs text-gray-600 leading-tight">
               <Shield className="w-5 h-5 flex-shrink-0 text-yellow-500/50" />
               <span>Your login is protected by secure encryption. Your information is kept private.</span>
            </div>
            <div className="flex items-center gap-3 text-left text-xs text-gray-600 leading-tight">
               <Lock className="w-5 h-5 flex-shrink-0 text-yellow-500/50" />
               <span>WHS will never ask for your password via email or chat.</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
