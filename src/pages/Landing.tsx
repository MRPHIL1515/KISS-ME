import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Heart, Music, Music2 } from 'lucide-react';

interface LandingProps {
  onAgree: (name: string) => void;
}

export default function Landing({ onAgree }: LandingProps) {
  const [name, setName] = useState('');
  const [step, setStep] = useState<1 | 2>(1);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const navigate = useNavigate();

  const noMessages = [
    "Non",
    "Tu es sûre ? 🥺",
    "Réfléchis encore...",
    "Je t'aime trop pour un non 💕",
    "S'il te plaît 😭",
    "Tu me brises le cœur 💔",
    "Allez dis oui !",
    "Je ne te laisserai pas cliquer non !"
  ];

  useEffect(() => {
    // We can't auto-play audio reliably without user interaction, 
    // so we'll start it on the first click.
    audioRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/02/07/audio_678272f232.mp3?filename=romantic-piano-110026.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleFirstInteraction = () => {
    if (!isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      setIsPlaying(true);
    }
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setStep(2);
    }
  };

  const handleNoHover = () => {
    setNoCount((prev) => prev + 1);
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoPosition({ x, y });
  };

  const handleYes = () => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff4d88', '#ff3366', '#ffffff']
    });
    
    setTimeout(() => {
      onAgree(name);
      navigate('/welcome');
    }, 2000);
  };

  return (
    <motion.div 
      className="min-h-screen flex items-center justify-center p-4 relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleFirstInteraction}
    >
      <button 
        onClick={(e) => { e.stopPropagation(); toggleMusic(); }}
        className="absolute top-4 right-4 p-3 rounded-full glass-panel text-brand-pink hover:text-brand-red transition-colors"
      >
        {isPlaying ? <Music size={24} /> : <Music2 size={24} className="opacity-50" />}
      </button>

      <motion.div 
        className="glass-panel rounded-3xl p-8 md:p-12 max-w-lg w-full text-center relative overflow-hidden"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.form 
              key="step1"
              onSubmit={handleNameSubmit}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <h1 className="text-3xl md:text-4xl font-serif text-brand-dark mb-6">
                Une question très importante pour toi...
              </h1>
              
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Entre ton prénom mon amour..."
                  className="w-full px-6 py-4 rounded-2xl bg-white/50 border-2 border-brand-pink/30 focus:border-brand-pink focus:outline-none focus:ring-4 focus:ring-brand-pink/20 transition-all text-lg placeholder-brand-dark/40"
                  required
                />
                <Heart className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-pink/50" />
              </div>

              <button
                type="submit"
                disabled={!name.trim()}
                className="btn-primary w-full py-4 rounded-2xl text-lg font-semibold tracking-wide disabled:opacity-50"
              >
                Continuer
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-10"
            >
              <h2 className="text-3xl md:text-5xl font-serif text-brand-dark leading-tight">
                {name}, veux-tu être ma copine ? 💍❤️
              </h2>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative min-h-[120px]">
                <motion.button
                  onClick={handleYes}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary px-10 py-4 rounded-full text-xl font-bold shadow-xl z-20"
                >
                  💖 Oui
                </motion.button>

                <motion.button
                  onMouseEnter={handleNoHover}
                  onClick={handleNoHover}
                  animate={{ 
                    x: noPosition.x, 
                    y: noPosition.y,
                    scale: Math.max(0.5, 1 - noCount * 0.1)
                  }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="bg-white/80 text-brand-dark px-8 py-4 rounded-full text-lg font-medium shadow-md border border-brand-pink/20 absolute sm:relative z-10"
                  style={{ 
                    ...(noCount > 0 ? { position: 'absolute' } : {})
                  }}
                >
                  💔 {noMessages[Math.min(noCount, noMessages.length - 1)]}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
