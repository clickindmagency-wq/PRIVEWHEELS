import React, { useState } from 'react';
import { MessageSquare, Sparkles, X, Send, Crown, ShieldCheck } from 'lucide-react';

interface FloatingConciergeProps {
  onRequestInvitation: () => void;
}

export const FloatingConcierge: React.FC<FloatingConciergeProps> = ({ onRequestInvitation }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    { sender: 'bot', text: 'Good day. Welcome to Privé Wheels Concierge. How may I assist your invitation inquiry today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInput('');

    setTimeout(() => {
      let botReply = 'Thank you for your inquiry. Our Selection Committee reviews candidates individually. Would you like to submit your formal Invitation Request now?';
      if (userText.toLowerCase().includes('cost') || userText.toLowerCase().includes('price') || userText.toLowerCase().includes('share')) {
        botReply = 'Members pay only 9.33% of vehicle value (e.g., ~$29,850 for a Maybach S 680), receiving 45 guaranteed days every year with zero maintenance or insurance friction.';
      } else if (userText.toLowerCase().includes('cars') || userText.toLowerCase().includes('fleet') || userText.toLowerCase().includes('rolls')) {
        botReply = 'Our current global portfolio includes the Rolls-Royce Spectre, Mercedes-Maybach S 680, Bentley Continental GT Speed, Ferrari 296 GTS, Porsche 911 GT3 RS, and Range Rover SV Autobiography.';
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      
      {/* Concierge Chat Popup Box */}
      {chatOpen && (
        <div className="glass-prive rounded-2xl w-80 sm:w-96 border-amber-500/40 shadow-2xl p-5 bg-zinc-950/95 flex flex-col justify-between h-96 animate-in fade-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Crown className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <div className="text-xs font-bold text-white font-display-luxury">Privé Concierge Desk</div>
                <div className="text-[9px] text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Live Private Advisor</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setChatOpen(false)}
              className="text-neutral-400 hover:text-white p-1 rounded hover:bg-white/5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1 text-xs font-light">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-amber-400 text-black font-medium rounded-br-none'
                      : 'bg-zinc-900 border border-white/10 text-neutral-200 rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input & Quick CTA */}
          <div>
            <form onSubmit={handleSendMessage} className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Ask Concierge..."
                value={input}
                onChange={e => setInput(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-amber-400 text-black hover:bg-amber-300 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <button
              onClick={() => {
                setChatOpen(false);
                onRequestInvitation();
              }}
              className="w-full py-2 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-[10px] uppercase tracking-widest font-semibold hover:bg-emerald-900 transition-colors text-center"
            >
              Apply For Private Membership Directly
            </button>
          </div>

        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        id="floating-concierge-toggle"
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full glass-prive border-amber-500/40 text-white shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:scale-105 transition-all duration-300 bg-black/80 backdrop-blur-xl"
      >
        <div className="relative">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping absolute top-0 right-0"></span>
          <MessageSquare className="w-5 h-5 text-amber-400" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline text-amber-200">
          Privé Concierge
        </span>
      </button>

    </div>
  );
};
