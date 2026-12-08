import { useState } from "react";
import { Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { Ghost, Lightbulb, Target, Sparkles } from "lucide-react";

import useGameStore from "../store/gameStore";

function MrWhiteGuess() {
  const {
    assignedPlayers,
    pendingMrWhiteId,
    gameStatus,
    submitMrWhiteGuess,
  } = useGameStore();

  const [guess, setGuess] = useState("");

  const player = assignedPlayers.find(
    (player) => player.id === pendingMrWhiteId
  );

  if (gameStatus === "finished") {
    return <Navigate to="/results" replace />;
  }

  if (gameStatus === "eliminationResult") {
    return <Navigate to="/elimination" replace />;
  }

  if (gameStatus !== "mrWhiteGuess" || !player) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!guess.trim()) return;

    submitMrWhiteGuess(guess);
  };

  return (
    <div className="page-container">
      {/* Animated Background */}
      <div className="bg-animated" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="page-content safe-top safe-bottom"
      >

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="content-card animate-slide-up text-center"
        >

          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            className="w-28 h-28 mx-auto mb-6 relative"
          >
            <div className="w-full h-full rounded-3xl bg-gradient-to-br from-gray-500/20 to-gray-600/20 flex items-center justify-center">
              <Ghost size={60} className="text-gray-300" />
            </div>
            <div className="absolute inset-0 rounded-3xl border-2 border-gray-400/30 animate-pulse" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="text-4xl font-black bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
          >
            Mr. White Discovered!
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="text-xl text-purple-400 mt-4 font-semibold"
          >
            {player.name}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            className="glass-card-strong p-6 mt-8 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-pink-500/10" />
            <div className="relative z-10">

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 mx-auto mb-4 relative"
              >
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-yellow-500/30 to-orange-500/30 flex items-center justify-center">
                  <Lightbulb size={32} className="text-yellow-400" />
                </div>
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="text-xl font-bold"
              >
                One Last Chance
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="text-gray-400 mt-3"
              >
                Guess the civilians' secret word correctly
                and you win the game!
              </motion.p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                >
                  <input
                    type="text"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    placeholder="Enter your guess"
                    aria-label="Secret word guess"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    className="glass-input text-center text-lg py-4"
                  />
                </motion.div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ y: -2 }}
                  type="submit"
                  disabled={!guess.trim()}
                  className="glass-btn glass-btn-primary glass-btn-full glass-btn-lg"
                >
                  <Target size={20} />
                  Submit Guess
                </motion.button>

              </form>

            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="text-gray-500 text-sm mt-5"
          >
            You only have one attempt.
          </motion.p>

        </motion.div>
      </motion.div>
    </div>
  );
}

export default MrWhiteGuess;