import { Phone, Volume2, Sparkles, Check } from 'lucide-react';

interface DevicePromptProps {
  onConfirm: () => void;
}

export default function DevicePrompt({ onConfirm }: DevicePromptProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] px-4 py-8 text-center z-11">
      {/* Container Card */}
      <div className="max-w-md w-full bg-white/80 backdrop-blur-lg rounded-3xl p-8 md:p-10 border border-rose-100 shadow-2xl card-glow-pink scale-95 transition-all animate-float-medium relative overflow-hidden">
        
        {/* Cute background blossom bubbles */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-rose-100/30 rounded-full blur-xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-100/35 rounded-full blur-2xl"></div>

        <div className="flex justify-center mb-6 text-rose-500 relative">
          <Sparkles className="absolute -top-4 -right-2 w-6 h-6 animate-pulse text-pink-400" />
          <div className="p-4 bg-rose-50 rounded-full">
            <Phone className="w-12 h-12 text-rose-500 animate-bounce" style={{ animationDuration: '3s' }} />
          </div>
        </div>

        <h2 className="font-story text-5xl text-rose-500 font-bold mb-6">
          Before we begin...
        </h2>

        <p className="font-shadows text-xl text-rose-400 font-medium mb-8">
          To make your special surprise truly magical, please prepare your screen:
        </p>

        {/* Requirements Checklist */}
        <div className="space-y-4 mb-10 text-left">
          <div className="flex items-start gap-3 p-4 bg-rose-50/40 rounded-2xl border border-rose-100/40">
            <div className="p-1 px-1.5 bg-rose-500 text-white rounded-lg mt-0.5 shadow-sm">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-rose-700 text-sm">Rotate Device Sideways</h4>
              <p className="font-sans text-xs text-rose-500/80 mt-0.5">
                Horizontal wide-screen mode is best to view the beautiful video frame.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-pink-50/40 rounded-2xl border border-pink-100/40">
            <div className="p-1 px-1.5 bg-pink-500 text-white rounded-lg mt-0.5 shadow-sm">
              <Volume2 className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-pink-700 text-sm">Ensure Sound is Enabled</h4>
              <p className="font-sans text-xs text-pink-500/80 mt-0.5">
                Turn your volume up! Songs and heartfelt voices sound better loud.
              </p>
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={onConfirm}
          className="w-full relative py-4 bg-gradient-to-r from-rose-500 via-pink-400 to-rose-500 text-white rounded-2xl text-base font-bold shadow-xl transition-all duration-300 transform active:scale-95 hover:scale-103 hover:shadow-rose-400/30 cursor-pointer overflow-hidden group"
        >
          <div className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <span className="flex items-center justify-center gap-2">
            I'm Ready! Unleash the Surprise! ✨
          </span>
        </button>
      </div>
    </div>
  );
}
