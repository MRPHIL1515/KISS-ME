import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Heart, CalendarHeart, Gamepad2, MailOpen } from 'lucide-react';

interface WelcomeProps {
  name: string;
}

export default function Welcome({ name }: WelcomeProps) {
  const navigate = useNavigate();

  // A placeholder date, could be dynamic or set by user
  const specialDate = new Date('2023-02-14T00:00:00');
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - specialDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <motion.div 
      className="min-h-screen flex flex-col items-center justify-center p-6 relative z-10"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8 }}
    >
      <div className="glass-panel rounded-3xl p-8 md:p-12 max-w-2xl w-full text-center space-y-10">
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
        >
          <Heart className="w-20 h-20 mx-auto text-brand-red fill-brand-pink animate-pulse mb-6" />
          <h1 className="text-4xl md:text-6xl font-serif text-brand-dark mb-4">
            Bienvenue mon amour, {name} ❤️
          </h1>
          <p className="text-xl text-brand-dark/80 font-light">
            Je suis si heureux que tu aies dit oui. Ce petit monde est créé juste pour nous.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <motion.div 
            className="bg-white/40 p-6 rounded-2xl border border-brand-pink/20 flex flex-col items-center justify-center space-y-3"
            whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.6)" }}
          >
            <CalendarHeart className="w-10 h-10 text-brand-pink" />
            <h3 className="text-lg font-semibold text-brand-dark">Notre Compteur</h3>
            <p className="text-3xl font-bold text-brand-red font-serif">{diffDays} jours</p>
            <p className="text-sm text-brand-dark/60">de bonheur ensemble</p>
          </motion.div>

          <motion.div 
            className="bg-white/40 p-6 rounded-2xl border border-brand-pink/20 flex flex-col items-center justify-center space-y-3"
            whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.6)" }}
          >
            <div className="flex -space-x-4">
              <img src="https://picsum.photos/seed/love1/100/100" alt="Nous" className="w-16 h-16 rounded-full border-4 border-white object-cover" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/love2/100/100" alt="Nous" className="w-16 h-16 rounded-full border-4 border-white object-cover" referrerPolicy="no-referrer" />
            </div>
            <h3 className="text-lg font-semibold text-brand-dark">Notre Galerie</h3>
            <p className="text-sm text-brand-dark/60">Nos plus beaux souvenirs</p>
          </motion.div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8">
          <motion.button
            onClick={() => navigate('/games')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary px-8 py-4 rounded-full text-lg font-bold shadow-lg flex items-center justify-center gap-3"
          >
            <Gamepad2 size={24} />
            Découvrir nos jeux 💘
          </motion.button>

          <motion.button
            onClick={() => navigate('/letter')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-brand-pink border-2 border-brand-pink px-8 py-4 rounded-full text-lg font-bold shadow-lg flex items-center justify-center gap-3 hover:bg-brand-light transition-colors"
          >
            <MailOpen size={24} />
            Lettre Secrète
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
