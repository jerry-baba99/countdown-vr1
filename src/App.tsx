import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppStage } from './types';
import FloatingHearts from './components/FloatingHearts';
import CountdownTimer from './components/CountdownTimer';
import DevicePrompt from './components/DevicePrompt';
import SuruchiVideoPlayer from './components/SuruchiVideoPlayer';
import BirthdayWish from './components/BirthdayWish';
import CelebrationCanvas from './components/CelebrationCanvas';
import { Heart } from 'lucide-react';

export default function App() {
  const [stage, setStage] = useState<AppStage>('COUNTDOWN');

  const handleTapForMore = () => {
    setStage('ORIENTATION_ALERT');
  };

  const handleDeviceConfirm = () => {
    setStage('VIDEO_PLAYER');
  };

  const handleVideoFinished = () => {
    setStage('BIRTHDAY_WISH');
  };

  const handleRestart = () => {
    setStage('COUNTDOWN');
  };

  // Determine beautiful custom backgrounds based on current stage
  const getBackgroundClass = () => {
    switch (stage) {
      case 'COUNTDOWN':
      case 'ORIENTATION_ALERT':
        return 'bg-gradient-to-tr from-rose-100 via-pink-50 to-indigo-100 text-rose-800 transition-all duration-1005';
      case 'VIDEO_PLAYER':
        return 'bg-slate-950 text-white transition-all duration-1005';
      case 'BIRTHDAY_WISH':
        return 'bg-gradient-to-b from-slate-950 via-purple-950 to-rose-950 text-white transition-all duration-1005';
      default:
        return 'bg-white';
    }
  };

  return (
    <div className={`min-h-screen relative overflow-x-hidden flex flex-col justify-between ${getBackgroundClass()}`}>
      
      {/* Gentle structural background floating hearts (Active during warm pastel stages) */}
      {(stage === 'COUNTDOWN' || stage === 'ORIENTATION_ALERT') && (
        <FloatingHearts count={22} />
      )}

      {/* Physics-driven Glowing Fireworks and Confetti (Active during the big Birthday Wish Stage) */}
      {stage === 'BIRTHDAY_WISH' && (
        <CelebrationCanvas active={true} />
      )}

      {/* Top Header Decorative Ribbon */}
      <header className="w-full max-w-7xl mx-auto px-6 py-4 flex justify-between items-center z-20 relative">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center border border-rose-200 shadow-sm animate-heartbeat">
            <Heart className="w-4.5 h-4.5 fill-current" />
          </div>
          <span className="font-sans text-xs font-bold tracking-widest text-rose-500/90 uppercase">
            With Love for Suruchi
          </span>
        </div>

        {stage === 'BIRTHDAY_WISH' && (
          <div className="font-shadows text-rose-300 font-bold text-lg animate-pulse">
            🎂 Magic is in the air... ✨
          </div>
        )}
      </header>

      {/* Main Container Stage Body */}
      <main className="flex-1 flex items-center justify-center w-full relative z-10 max-w-7xl mx-auto overflow-hidden px-4">
        <AnimatePresence mode="wait">
          {stage === 'COUNTDOWN' && (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
              className="w-full"
            >
              <CountdownTimer onTapForMore={handleTapForMore} />
            </motion.div>
          )}

          {stage === 'ORIENTATION_ALERT' && (
            <motion.div
              key="orientation"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full flex justify-center"
            >
              <DevicePrompt onConfirm={handleDeviceConfirm} />
            </motion.div>
          )}

          {stage === 'VIDEO_PLAYER' && (
            <motion.div
              key="video"
              initial={{ opacity: 0, filter: 'brightness(0.3)' }}
              animate={{ opacity: 1, filter: 'brightness(1)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full flex justify-center"
            >
              <SuruchiVideoPlayer onVideoFinished={handleVideoFinished} />
            </motion.div>
          )}

          {stage === 'BIRTHDAY_WISH' && (
            <motion.div
              key="wish"
              initial={{ opacity: 0, scale: 0.98, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="w-full"
            >
              <BirthdayWish onRestart={handleRestart} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Aesthetic Footer */}
      <footer className="w-full text-center py-6 font-sans text-[10px] tracking-widest text-rose-400/60 uppercase select-none z-20 relative">
        Made with absolute adoration and devotion • Forever Yours ❤️
      </footer>
    </div>
  );
}
