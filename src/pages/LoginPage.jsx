import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Gift, Sparkles, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ChristmasDecoration from '@/components/ChristmasDecoration';
import { useToast } from '@/components/ui/use-toast';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        variant: "destructive",
        title: "🎅 Santa needs more info!",
        description: "Please enter both email and password.",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
  "https://proud-resonance-400a.mick20020607.workers.dev/api/login",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  }
);


      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      
      // Store token
      localStorage.setItem('token', data.token);
      
      toast({
        title: "🎄 Welcome back!",
        description: "Successfully logged into the workshop.",
      });

      // Navigate to chat
      navigate('/chat');
    } catch (error) {
      console.error('Login error:', error);
      toast({
        variant: "destructive",
        title: "❄️ Access Denied",
        description: "Incorrect email or password. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Login - Christmas AI Chat</title>
        <meta name="description" content="Login to your festive Christmas AI assistant account." />
      </Helmet>
      
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-red-900 via-green-900 to-red-950 flex items-center justify-center p-4">
        {/* Christmas decorations */}
        <ChristmasDecoration />
        
        {/* Snowflake overlay */}
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-white opacity-60"
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: -20,
                rotate: 0
              }}
              animate={{
                y: window.innerHeight + 20,
                rotate: 360,
                x: Math.random() * window.innerWidth
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5
              }}
            >
              ❄️
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden relative z-10"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 to-green-600 p-8 text-center border-b border-white/20">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm shadow-inner ring-2 ring-gold-300">
                <Gift className="w-8 h-8 text-yellow-300" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white flex items-center justify-center gap-2">
              Santa's Login
              <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
            </h1>
            <p className="text-white/80 mt-2 text-sm">
              Sign in to access your festive assistant
            </p>
          </div>

          {/* Login Form */}
          <div className="p-8 space-y-6">
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="text-white/90 text-sm font-medium ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elf@northpole.com"
                    className="w-full pl-12 pr-4 py-3 bg-white/10 text-white placeholder-white/40 rounded-xl border border-white/20 focus:outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-200/20 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-white/90 text-sm font-medium ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-3 bg-white/10 text-white placeholder-white/40 rounded-xl border border-white/20 focus:outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-200/20 transition-all"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-6 bg-gradient-to-r from-red-500 to-green-500 hover:from-red-600 hover:to-green-600 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 animate-spin" /> Checking List...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Start Festivities <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </form>
          </div>
          
          <div className="px-8 pb-8 text-center">
            <p className="text-white/40 text-xs">
              Protected by North Pole Security • SSL Encrypted
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}

export default LoginPage;