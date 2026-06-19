import { useState, useEffect } from 'react';
import { Heart, Sparkles, Gift, Star, Mail, RefreshCw, Send } from 'lucide-react';

interface BirthdayWishProps {
  onRestart: () => void;
}

export default function BirthdayWish({ onRestart }: BirthdayWishProps) {
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [heartsCount, setHeartsCount] = useState<number>(0);
  const [interactiveHearts, setInteractiveHearts] = useState<{ id: number; left: number; top: number; delay: number }[]>([]);
  const [activeTab, setActiveTab] = useState<'LETTER' | 'WISHES' | 'MEMORIES'>('LETTER');

  // Trigger interactive heart bursts when she taps "Send Love"
  const handleSendLove = () => {
    setHeartsCount((prev) => prev + 1);
    const newHearts = Array.from({ length: 12 }).map((_, i) => ({
      id: Date.now() + i,
      left: 10 + Math.random() * 80, // randomized horizontal positions
      top: 90,
      delay: Math.random() * 0.4,
    }));
    setInteractiveHearts((prev) => [...prev, ...newHearts]);
  };

  // Clean up floating interactive hearts to prevent performance decay
  useEffect(() => {
    if (interactiveHearts.length > 50) {
      setInteractiveHearts((prev) => prev.slice(interactiveHearts.length - 30));
    }
  }, [interactiveHearts]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] px-4 py-8 text-center z-10 select-none relative w-full max-w-4xl mx-auto">
      
      {/* Dynamic Interactive Heart Streams */}
      {interactiveHearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-rose-500 pointer-events-none animate-float-slow z-50 text-3xl h-10 w-10"
          style={{
            left: `${heart.left}%`,
            top: '80%',
            animationDuration: '2.5s',
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart className="w-full h-full fill-current filter drop-shadow-md" />
        </div>
      ))}

      {/* Header Birthday Message */}
      <div className="mb-8 relative">
        <div className="absolute -top-12 inset-x-0 flex justify-center text-pink-400 animate-bounce">
          <Heart className="w-10 h-10 fill-current text-rose-505 animate-pulse" />
        </div>
        
        <h1 className="font-story text-6xl md:text-9xl text-white font-bold leading-tight drop-shadow-[0_4px_12px_rgba(244,63,94,0.85)] select-none">
          Happy Birthday, Suruchi!
        </h1>
        
        <p className="font-shadows text-3xl md:text-4xl text-rose-300 font-medium tracking-wide mt-3 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
          You are my absolute world, my sunshine, and my happily ever after 💖
        </p>
      </div>

      {/* Main Interactive Deck */}
      <div className="w-full bg-white/80 backdrop-blur-xl rounded-3xl p-5 md:p-8 border border-rose-100/90 shadow-2xl card-glow-pink scale-95 transition-all mb-8 relative">
        
        {/* Navigation Tabs for the surprise deck */}
        <div className="flex border-b border-rose-100 pb-4 mb-6 gap-2 justify-center">
          <button
            onClick={() => { setActiveTab('LETTER'); setIsLetterOpen(true); }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'LETTER'
                ? 'bg-rose-500 text-white shadow-md'
                : 'text-rose-400 hover:bg-rose-50'
            }`}
          >
            <Mail className="w-4 h-4" /> My Letter to You
          </button>
          
          <button
            onClick={() => setActiveTab('WISHES')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'WISHES'
                ? 'bg-rose-500 text-white shadow-md'
                : 'text-rose-400 hover:bg-rose-50'
            }`}
          >
            <Gift className="w-4 h-4" /> Sweet Surprises
          </button>

          <button
            onClick={() => setActiveTab('MEMORIES')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'MEMORIES'
                ? 'bg-rose-500 text-white shadow-md'
                : 'text-rose-400 hover:bg-rose-50'
            }`}
          >
            <Star className="w-4 h-4" /> Eternal Sparkles
          </button>
        </div>

        {/* Tab Content: Letter */}
        {activeTab === 'LETTER' && (
          <div className="flex flex-col items-center">
            {!isLetterOpen ? (
              <div className="flex flex-col items-center py-6">
                <div className="p-6 bg-rose-50 rounded-full mb-4 animate-pulse">
                  <Mail className="w-12 h-12 text-rose-400" />
                </div>
                <h3 className="font-shadows text-2xl text-rose-500 font-bold mb-3">
                  You received a sealed letter!
                </h3>
                <button
                  onClick={() => setIsLetterOpen(true)}
                  className="px-6 py-3 bg-rose-500 text-white font-bold rounded-2xl hover:bg-rose-600 shadow-md transition-all transform active:scale-95 cursor-pointer"
                >
                  Click to open envelope 💌
                </button>
              </div>
            ) : (
              <div className="text-left w-full space-y-4 font-shadows text-rose-700 leading-relaxed text-lg md:text-xl p-4 bg-rose-50/30 rounded-2xl border border-rose-100/50">
                <div className="text-right text-xs font-sans text-rose-400 font-semibold mb-2">My Heart to Yours 💌</div>
                <p>My Dearest Suruchi,</p>
                <p>
                  Today is the most beautiful day of the year because it is the day the most amazing person was born. You bring so much joy, sweet laughter, and radiant light into my life that every day with you feels like a beautiful dream come true.
                </p>
                <p>
                  I love you more than words could ever describe, more than the stars in the night sky, and with every single beat of my heart. Whenever you smile, my entire world glows. Happy Birthday, my beautiful angel! 🎂🎈
                </p>
                <p className="text-right font-story text-3xl text-rose-600 mt-6 block">
                  Yours Forever & Always ❤️
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tab Content: Wishes */}
        {activeTab === 'WISHES' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-2 text-left">
            <div className="p-4 bg-pink-50/50 rounded-2xl border border-pink-100 flex gap-3">
              <span className="text-2xl mt-1">🎀</span>
              <div>
                <h4 className="font-sans font-bold text-pink-700 text-sm">Infinite Hugs & Kisses</h4>
                <p className="font-sans text-xs text-pink-500/80 mt-1">
                  A lifetime supply of warm cuddles, forehead kisses, and sweet tight hugs whenever you need them.
                </p>
              </div>
            </div>

            <div className="p-4 bg-rose-50/50 rounded-2xl border border-rose-100 flex gap-3">
              <span className="text-2xl mt-1">🌟</span>
              <div>
                <h4 className="font-sans font-bold text-rose-700 text-sm">Every Wish Come True</h4>
                <p className="font-sans text-xs text-rose-500/80 mt-1">
                  May your year be filled with beautiful successes, radiant health, and endless magical moments.
                </p>
              </div>
            </div>

            <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex gap-3">
              <span className="text-2xl mt-1">🍰</span>
              <div>
                <h4 className="font-sans font-bold text-emerald-700 text-sm">Sweet Treats & Smiles</h4>
                <p className="font-sans text-xs text-emerald-500/80 mt-1">
                  Hoping you enjoy of the sweetest cake today! Wishing you endless laughs and gorgeous smiles.
                </p>
              </div>
            </div>

            <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100 flex gap-3">
              <span className="text-2xl mt-1">👑</span>
              <div>
                <h4 className="font-sans font-bold text-amber-700 text-sm">My Forever Princess</h4>
                <p className="font-sans text-xs text-amber-500/80 mt-1">
                  I promise to always stand by you, dry any tear, and protect your precious heartbeat forever.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Memories */}
        {activeTab === 'MEMORIES' && (
          <div className="space-y-4 py-2 text-left">
            <h4 className="font-shadows text-2xl text-rose-500 font-bold mb-4 text-center">
              Our Loveliest Devoted Prompts ✨
            </h4>
            <div className="space-y-3 font-sans text-xs md:text-sm text-rose-600">
              <div className="p-3 bg-white/60 rounded-xl border border-rose-100 flex justify-between items-center">
                <span>🌹 "My love for you grows with every sunrise"</span>
                <span className="font-mono text-[10px] bg-rose-100 text-rose-500 px-2 py-0.5 rounded-full">True</span>
              </div>
              <div className="p-3 bg-white/60 rounded-xl border border-rose-100 flex justify-between items-center">
                <span>🔐 "Locked inside my heart forever and ever"</span>
                <span className="font-mono text-[10px] bg-rose-100 text-rose-500 px-2 py-0.5 rounded-full">Devoted</span>
              </div>
              <div className="p-3 bg-white/60 rounded-xl border border-rose-100 flex justify-between items-center">
                <span>💫 "Together, we shine brighter than any constellation"</span>
                <span className="font-mono text-[10px] bg-rose-100 text-rose-500 px-2 py-0.5 rounded-full">Infinite</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Love Burst Interactive Section */}
      <div className="flex flex-col items-center gap-4 mb-12">
        <button
          onClick={handleSendLove}
          className="flex items-center gap-2 px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full text-lg shadow-lg hover:shadow-rose-400/50 transition-all scale-100 hover:scale-105 active:scale-95 cursor-pointer"
        >
          Send Love Hearts to Suruchi <Send className="w-5 h-5 animate-pulse" />
        </button>
        {heartsCount > 0 && (
          <span className="font-shadows text-xl text-rose-200 bg-pink-900/40 backdrop-blur-sm px-4 py-1.5 rounded-full border border-pink-700/30">
            💖 Hearts Sent: {heartsCount} times! 💖
          </span>
        )}
      </div>

      {/* Restart/Replay actions */}
      <div className="flex justify-center items-center gap-4">
        <button
          onClick={onRestart}
          className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white rounded-full font-sans text-xs transition-all tracking-wider font-semibold cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Replay Whole Journey
        </button>
      </div>
    </div>
  );
}
