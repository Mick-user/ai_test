
import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Gift, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ChatMessage from '@/components/ChatMessage';
import ChristmasDecoration from '@/components/ChristmasDecoration';
import { useToast } from '@/components/ui/use-toast';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

function getDeviceId() {
  let id = localStorage.getItem("device_id");

  if (!id) {
    id = crypto.randomUUID(); // Browser built-in
    localStorage.setItem("device_id", id);
  }

  return id;
}

function ChatPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: '🎄 Ho ho ho! Welcome to Christmas Chat! I\'m your festive AI assistant. How can I spread some holiday cheer today?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Automatically focus input when loading completes (AI finishes replying)
  useEffect(() => {
    if (!isLoading) {
      // Small timeout ensures the DOM has updated to remove 'disabled' attribute before focusing
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 10);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    toast({
      title: "👋 See you later!",
      description: "You've successfully logged out. Happy Holidays!",
    });
    navigate('/');
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Not logged in");
      }

      const response = await fetch(
        "https://proud-resonance-400a.mick20020607.workers.dev",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Device-Id": getDeviceId(),
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify({
            messages: [
              { role: "system", content: "You are a Christmas assistant" },
              ...messages.map(m => ({
                role: m.role,
                content: m.content
              }))
            ]
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        // Throw Cloudflare error
        throw new Error(data.error || `API error ${response.status}`);
      }
      
      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: data.choices[0].message.content,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      
      toast({
        title: "✨ Message delivered!",
        description: "Your festive AI friend has responded.",
      });
    } catch (error) {
      console.error(error);

      if (error.message === "Not logged in") {
        navigate('/');
        return;
      }

      toast({
        variant: "destructive",
        title: "⚠️ Cannot send message",
        description: error.message || "Unknown error",
      });

      // Remove the user message that failed to send
      setMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      <Helmet>
        <title>Christmas AI Chat - Festive Holiday Assistant</title>
        <meta name="description" content="Chat with a festive AI assistant in a warm Christmas atmosphere. Get helpful responses with holiday cheer and Christmas spirit!" />
      </Helmet>
      
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-red-900 via-green-900 to-red-950">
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

        {/* Main chat container */}
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-4xl bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-red-600 to-green-600 p-6 border-b border-white/20 relative">
              {/* Avatar and Logout - Positioned Absolute Top Right */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full ring-2 ring-white/20 hover:ring-white/40 p-0 overflow-hidden bg-white/10">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="https://ui.shadcn.com/avatars/02.png" alt="User" />
                        <AvatarFallback className="bg-green-700 text-white font-bold">
                          <User className="h-5 w-5" />
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">Elf Helper</p>
                        <p className="text-xs leading-none text-muted-foreground">elf@northpole.com</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600 cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="flex items-center justify-center gap-3">
                <Gift className="w-8 h-8 text-yellow-300" />
                <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                  🎄 Christmas AI Chat
                  <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
                </h1>
              </div>
              <p className="text-center text-white/90 mt-2 text-sm">
                Your festive AI companion spreading holiday cheer! ✨
              </p>
            </div>

            {/* Messages container */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-red-950/20 to-green-950/20">
              <AnimatePresence mode="popLayout">
                {messages.map((message) => (
                  <ChatMessage key={message.id} message={message} />
                ))}
              </AnimatePresence>
              
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-white/80"
                >
                  <div className="flex gap-1">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      className="w-2 h-2 bg-yellow-400 rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 bg-red-400 rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      className="w-2 h-2 bg-green-400 rounded-full"
                    />
                  </div>
                  <span className="text-sm">Santa's helper is typing...</span>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input area */}
            <div className="p-6 bg-gradient-to-r from-green-900/40 to-red-900/40 border-t border-white/20">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Share your holiday wishes... 🎅"
                    disabled={isLoading}
                    rows="1"
                    className="w-full px-6 py-4 bg-white/90 text-gray-800 rounded-2xl border-2 border-gold-300 focus:outline-none focus:border-gold-500 focus:ring-4 focus:ring-gold-200/50 transition-all duration-300 placeholder-gray-500 resize-none disabled:opacity-50 shadow-lg"
                    style={{ minHeight: '56px', maxHeight: '120px' }}
                  />
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isLoading}
                  className="px-8 py-4 h-14 bg-gradient-to-r from-red-500 to-green-500 hover:from-red-600 hover:to-green-600 text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 group"
                >
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <span>Send</span>
                </Button>
              </div>
              <p className="text-center text-white/60 text-xs mt-3">
                🎁 Powered by OpenAI • Spreading joy one message at a time
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default ChatPage;
