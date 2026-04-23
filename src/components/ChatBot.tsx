import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Send, X, Bot, User, Loader2 } from 'lucide-react';
import { askGemini } from '../services/geminiService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const ChatBot = ({ context }: { context: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your Pharma-Decision Analytics assistant. Ask me anything about the survey data or statistical findings.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await askGemini(userMessage, context);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error processing your request.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-white brutalist-border brutalist-shadow w-80 md:w-96 mb-4 flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="bg-slate-900 justify-between items-center flex p-4 text-white">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-amber-500" />
                <span className="font-black text-xs uppercase tracking-widest">Statistical Assistant</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:text-amber-500 transition-colors"
                id="close-chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3 text-[11px] font-bold brutalist-border ${
                    msg.role === 'user' 
                      ? 'bg-blue-100 text-slate-800' 
                      : 'bg-white text-slate-900'
                  }`}>
                    <div className="flex items-center gap-1 mb-1 opacity-50 uppercase text-[8px] font-black">
                      {msg.role === 'user' ? (
                        <><span>You</span><User className="w-2 h-2" /></>
                      ) : (
                        <><span>AI</span><Bot className="w-2 h-2" /></>
                      )}
                    </div>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white brutalist-border p-3">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-900" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t-2 border-slate-900 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about the data..."
                  className="flex-grow bg-slate-100 border-2 border-slate-900 p-2 text-xs font-bold focus:outline-none focus:bg-white"
                  id="chat-input"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading}
                  className="bg-slate-900 text-white p-2 brutalist-border hover:bg-slate-800 disabled:opacity-50"
                  id="send-chat"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-amber-500 text-slate-900 p-4 rounded-none brutalist-border brutalist-shadow hover:-translate-x-1 hover:-translate-y-1 transition-transform active:translate-x-0 active:translate-y-0"
        id="toggle-chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
};
