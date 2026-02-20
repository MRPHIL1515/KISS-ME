import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Brain, Target, Trophy, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Quiz Component ---
const Quiz = () => {
  const questions = [
    { q: "Où nous sommes-nous rencontrés pour la première fois ?", options: ["Au parc", "Au café", "À une soirée", "En ligne"], a: 1 },
    { q: "Quelle est ma couleur préférée ?", options: ["Bleu", "Rouge", "Vert", "Rose"], a: 3 },
    { q: "Quel est notre film préféré ?", options: ["Titanic", "La La Land", "N'oublie jamais", "Inception"], a: 1 }
  ];
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (index: number) => {
    if (index === questions[currentQ].a) setScore(score + 1);
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
      if (score + (index === questions[currentQ].a ? 1 : 0) === questions.length) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    }
  };

  if (showResult) {
    return (
      <div className="text-center space-y-6">
        <Trophy className="w-16 h-16 mx-auto text-yellow-400" />
        <h3 className="text-2xl font-serif">Résultat du Quiz</h3>
        <p className="text-xl">Tu as eu {score} sur {questions.length} !</p>
        {score === questions.length ? (
          <p className="text-brand-pink font-bold text-lg">Parfait ! Tu me connais par cœur ❤️</p>
        ) : (
          <p className="text-brand-dark/70">Presque parfait ! Je t'aime quand même 💕</p>
        )}
        <button onClick={() => { setCurrentQ(0); setScore(0); setShowResult(false); }} className="btn-primary px-6 py-2 rounded-full mt-4">
          Rejouer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-serif text-center mb-4">Question {currentQ + 1}/{questions.length}</h3>
      <p className="text-lg text-center font-medium">{questions[currentQ].q}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {questions[currentQ].options.map((opt, i) => (
          <button key={i} onClick={() => handleAnswer(i)} className="bg-white/50 hover:bg-brand-pink hover:text-white transition-colors p-4 rounded-xl border border-brand-pink/20">
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- Memory Component ---
const Memory = () => {
  const emojis = ['💖', '🌹', '🍫', '🥂', '🧸', '💌'];
  const [cards, setCards] = useState<{id: number, emoji: string, isFlipped: boolean, isMatched: boolean}[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const shuffled = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, i) => ({ id: i, emoji, isFlipped: false, isMatched: false }));
    setCards(shuffled);
    setFlipped([]);
    setMoves(0);
    setWon(false);
  };

  const handleCardClick = (index: number) => {
    if (flipped.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);
    
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      if (cards[newFlipped[0]].emoji === cards[newFlipped[1]].emoji) {
        setTimeout(() => {
          const matchedCards = [...newCards];
          matchedCards[newFlipped[0]].isMatched = true;
          matchedCards[newFlipped[1]].isMatched = true;
          setCards(matchedCards);
          setFlipped([]);
          if (matchedCards.every(c => c.isMatched)) {
            setWon(true);
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...newCards];
          resetCards[newFlipped[0]].isFlipped = false;
          resetCards[newFlipped[1]].isFlipped = false;
          setCards(resetCards);
          setFlipped([]);
        }, 1000);
      }
    }
  };

  if (won) {
    return (
      <div className="text-center space-y-6">
        <Trophy className="w-16 h-16 mx-auto text-yellow-400" />
        <h3 className="text-2xl font-serif">Gagné !</h3>
        <p className="text-xl">Tu as trouvé toutes les paires en {moves} coups !</p>
        <button onClick={initGame} className="btn-primary px-6 py-2 rounded-full mt-4 flex items-center justify-center mx-auto gap-2">
          <RefreshCw size={18} /> Rejouer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-center text-brand-dark/70 mb-4">Coups : {moves}</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {cards.map((card, i) => (
          <motion.div
            key={card.id}
            className={`aspect-square flex items-center justify-center text-3xl rounded-xl cursor-pointer transition-all duration-300 ${card.isFlipped || card.isMatched ? 'bg-white shadow-md' : 'bg-brand-pink/20 border border-brand-pink/30'}`}
            onClick={() => handleCardClick(i)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {card.isFlipped || card.isMatched ? card.emoji : ''}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- Click Hearts Component ---
const ClickHearts = () => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && isPlaying) {
      setIsPlaying(false);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
    return () => clearTimeout(timer);
  }, [timeLeft, isPlaying]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
    moveTarget();
  };

  const moveTarget = () => {
    setTargetPos({
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20
    });
  };

  const handleHeartClick = () => {
    if (!isPlaying) return;
    setScore(score + 1);
    moveTarget();
    // Optional: play a soft sound here
  };

  if (!isPlaying && timeLeft === 0) {
    return (
      <div className="text-center space-y-6">
        <Trophy className="w-16 h-16 mx-auto text-yellow-400" />
        <h3 className="text-2xl font-serif">Temps écoulé !</h3>
        <p className="text-xl">Tu as attrapé {score} cœurs ! ❤️</p>
        <button onClick={startGame} className="btn-primary px-6 py-2 rounded-full mt-4 flex items-center justify-center mx-auto gap-2">
          <RefreshCw size={18} /> Rejouer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 relative h-[400px] w-full bg-white/30 rounded-2xl overflow-hidden border border-brand-pink/20">
      {!isPlaying && timeLeft === 30 ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm z-10">
          <h3 className="text-2xl font-serif mb-4">Attrape les cœurs !</h3>
          <p className="mb-6 text-center px-4">Clique sur un maximum de cœurs en 30 secondes.</p>
          <button onClick={startGame} className="btn-primary px-8 py-3 rounded-full text-lg">
            Commencer
          </button>
        </div>
      ) : null}
      
      <div className="absolute top-4 left-4 font-bold text-lg">Score: {score}</div>
      <div className="absolute top-4 right-4 font-bold text-lg text-brand-red">00:{timeLeft.toString().padStart(2, '0')}</div>
      
      {isPlaying && (
        <motion.div
          className="absolute cursor-pointer"
          style={{ left: `${targetPos.x}%`, top: `${targetPos.y}%` }}
          onClick={handleHeartClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <Heart className="w-12 h-12 text-brand-red fill-brand-pink drop-shadow-md" />
        </motion.div>
      )}
    </div>
  );
};

export default function Games() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'quiz' | 'memory' | 'click'>('quiz');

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

      <div className="glass-panel rounded-3xl p-6 md:p-10 w-full max-w-4xl">
        <h1 className="text-3xl md:text-5xl font-serif text-center text-brand-dark mb-8">
          Nos Mini-Jeux 💘
        </h1>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button 
            onClick={() => setActiveTab('quiz')}
            className={`px-6 py-3 rounded-full font-medium flex items-center gap-2 transition-all ${activeTab === 'quiz' ? 'bg-brand-pink text-white shadow-md' : 'bg-white/50 hover:bg-white text-brand-dark'}`}
          >
            <Brain size={20} /> Quiz Amoureux
          </button>
          <button 
            onClick={() => setActiveTab('memory')}
            className={`px-6 py-3 rounded-full font-medium flex items-center gap-2 transition-all ${activeTab === 'memory' ? 'bg-brand-pink text-white shadow-md' : 'bg-white/50 hover:bg-white text-brand-dark'}`}
          >
            <Target size={20} /> Memory
          </button>
          <button 
            onClick={() => setActiveTab('click')}
            className={`px-6 py-3 rounded-full font-medium flex items-center gap-2 transition-all ${activeTab === 'click' ? 'bg-brand-pink text-white shadow-md' : 'bg-white/50 hover:bg-white text-brand-dark'}`}
          >
            <Heart size={20} /> Attrape-Cœurs
          </button>
        </div>

        <div className="bg-white/40 rounded-2xl p-6 md:p-8 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'quiz' && <Quiz />}
              {activeTab === 'memory' && <Memory />}
              {activeTab === 'click' && <ClickHearts />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
