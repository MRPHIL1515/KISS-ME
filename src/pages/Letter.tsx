import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LetterProps {
  name: string;
}

export default function Letter({ name }: LetterProps) {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const fullText = `Mon amour, ${name},\n\nDepuis que tu es dans ma vie, chaque jour est une nouvelle aventure remplie de bonheur et de rires. Tu es la personne qui fait battre mon cœur plus fort et qui illumine mes journées les plus sombres.\n\nJe voulais créer ce petit espace juste pour nous, pour te rappeler à quel point tu comptes pour moi. J'espère que ces petits jeux t'ont fait sourire autant que tu me fais sourire chaque jour.\n\nJe t'aime plus que les mots ne peuvent le dire.\n\nJoyeuse Saint-Valentin ! ❤️\n\nTon amour.`;

  useEffect(() => {
    if (isOpen) {
      let i = 0;
      const typingInterval = setInterval(() => {
        if (i < fullText.length) {
          setTypedText(fullText.substring(0, i + 1));
          i++;
        } else {
          clearInterval(typingInterval);
          setIsTypingComplete(true);
        }
      }, 50); // Adjust speed here

      return () => clearInterval(typingInterval);
    }
  }, [isOpen, fullText]);

  const handleOpen = () => {
    setIsOpen(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d88', '#ff3366', '#ffffff']
    });
  };

  const handleLoveMore = () => {
    confetti({
      particleCount: 200,
      spread: 160,
      origin: { y: 0.8 },
      colors: ['#ff4d88', '#ff3366', '#ffffff']
    });
  };

  return (
    <motion.div 
      className="min-h-screen flex flex-col items-center p-4 md:p-8 relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button 
        onClick={() => navigate('/welcome')}
        className="self-start mb-6 flex items-center gap-2 text-brand-dark hover:text-brand-pink transition-colors bg-white/50 px-4 py-2 rounded-full"
      >
        <ArrowLeft size={20} /> Retour
      </button>

      <div className="flex-1 flex items-center justify-center w-full max-w-3xl">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0, y: -50 }}
              whileHover={{ scale: 1.05, rotate: [-2, 2, -2, 0] }}
              transition={{ duration: 0.5 }}
              className="cursor-pointer group relative"
              onClick={handleOpen}
            >
              <div className="w-64 h-48 md:w-80 md:h-60 bg-white shadow-2xl rounded-lg relative overflow-hidden border-2 border-brand-pink/30 flex items-center justify-center">
                {/* Envelope flap */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-light border-b-2 border-brand-pink/20 origin-top transform transition-transform duration-500 group-hover:rotate-x-180 z-20" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}></div>
                
                <Mail className="w-16 h-16 text-brand-pink z-10 opacity-50 group-hover:scale-110 transition-transform" />
                
                <div className="absolute bottom-4 text-center w-full text-brand-dark font-serif italic z-10">
                  Pour {name} 💌
                </div>
              </div>
              <p className="text-center mt-6 text-brand-dark/70 animate-pulse">Clique pour ouvrir</p>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="glass-panel rounded-3xl p-8 md:p-12 w-full relative"
            >
              <Heart className="absolute top-6 right-6 text-brand-pink/30 w-16 h-16 -rotate-12" />
              <Heart className="absolute bottom-6 left-6 text-brand-red/20 w-12 h-12 rotate-12" />
              
              <h2 className="text-3xl font-serif text-brand-dark mb-8 border-b border-brand-pink/20 pb-4">
                Lettre Secrète
              </h2>
              
              <div className="min-h-[300px] text-lg md:text-xl text-brand-dark/90 leading-relaxed font-serif whitespace-pre-wrap">
                {typedText}
                {!isTypingComplete && <span className="animate-pulse">|</span>}
              </div>

              <AnimatePresence>
                {isTypingComplete && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-12 flex justify-center"
                  >
                    <button
                      onClick={handleLoveMore}
                      className="btn-primary px-8 py-4 rounded-full text-lg font-bold shadow-lg flex items-center gap-3 hover:scale-105 transition-transform"
                    >
                      <Heart className="fill-white" /> Je t'aime encore plus
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
