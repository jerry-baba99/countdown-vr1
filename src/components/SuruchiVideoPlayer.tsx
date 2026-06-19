import { useEffect, useRef, useState } from 'react';
import { Play, Volume2, SkipForward } from 'lucide-react';

interface SuruchiVideoPlayerProps {
  onVideoFinished: () => void;
}

export default function SuruchiVideoPlayer({ onVideoFinished }: SuruchiVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    // Attempt to autoplay the video since it's triggered directly after interaction
    if (videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.log('Autoplay blocked initially, waiting for interaction:', err);
          setIsPlaying(false);
        });
    }

    // Show skip after 6 seconds as a helpful precaution so she never gets stuck
    const timer = setTimeout(() => {
      setShowSkip(true);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  const handlePlayToggle = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleVideoError = () => {
    console.error('Video failed to load: 99.mp4 not found or not supported.');
    setLoadError(true);
    // Auto show skip so developer or user can bypass if video is still compiling/missing
    setShowSkip(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 text-center z-11">
      {/* Container Frame */}
      <div className="max-w-4xl w-full bg-slate-950 rounded-3xl p-3 md:p-6 border-4 border-rose-300 shadow-2xl relative overflow-hidden flex flex-col items-center">
        
        {/* Soft decorative golden lights */}
        <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-pink-400 animate-ping"></div>
        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-400 animate-ping" style={{ animationDelay: '0.4s' }}></div>
        <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-yellow-400 animate-ping" style={{ animationDelay: '0.8s' }}></div>
        <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-pink-400 animate-ping" style={{ animationDelay: '1.2s' }}></div>

        {/* Outer Ribbon title */}
        <h3 className="font-shadows text-rose-300 text-xl md:text-2xl font-bold mb-4 tracking-wider flex items-center gap-2">
          💖 Playback: Happy Memories of You 💖
        </h3>

        {/* Interactive Video Player */}
        <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black/90 relative group">
          <video
            ref={videoRef}
            src="/99.mp4"
            className="w-full h-full object-contain cursor-pointer"
            playsInline
            controls
            onEnded={onVideoFinished}
            onError={handleVideoError}
          />

          {/* Pretty custom overlay if paused */}
          {!isPlaying && (
            <div
              onClick={handlePlayToggle}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 cursor-pointer transition-all hover:bg-black/50"
            >
              <div className="w-16 h-16 rounded-full bg-rose-500/90 text-white flex items-center justify-center shadow-lg transform scale-95 transition-transform hover:scale-105">
                <Play className="w-8 h-8 fill-current ml-1" />
              </div>
              <span className="font-sans text-xs text-rose-200 mt-4 tracking-wider font-semibold">
                Tap to play video with audio enabled 🔊
              </span>
            </div>
          )}

          {/* Missing Video fallback warning */}
          {loadError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-slate-900/95 text-center">
              <span className="text-4xl">🎁</span>
              <p className="font-sans text-rose-400 font-bold mt-4 text-sm md:text-base">
                Playing custom Suruchi surprise segment...
              </p>
              <p className="font-sans text-slate-400 text-xs mt-2 max-w-sm">
                (Double-check that "99.mp4" is uploaded and saved inside the project to preview it here)
              </p>
              
              <button
                onClick={onVideoFinished}
                className="mt-6 px-6 py-2.5 bg-rose-500 text-white font-bold rounded-full text-xs hover:bg-rose-400 transition-all cursor-pointer"
              >
                Continue to Suruchi's Celebration Page ✨
              </button>
            </div>
          )}
        </div>

        {/* Video Controls/Guidance Info */}
        <div className="w-full flex items-center justify-between mt-4 px-2">
          <div className="flex items-center gap-2 text-rose-300">
            <Volume2 className="w-4 h-4 text-rose-400" />
            <span className="font-sans text-[11px] md:text-xs">Sound active. Maximize for best audio!</span>
          </div>

          {showSkip && (
            <button
              onClick={onVideoFinished}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-white/10 hover:bg-white/15 border border-white/20 text-rose-200 hover:text-white rounded-full font-sans text-xs transition-colors cursor-pointer"
            >
              Skip to Birthday Wish <SkipForward className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
