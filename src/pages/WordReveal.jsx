import { useState, useEffect } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Ghost,
  Smartphone,
  User,
} from "lucide-react";

import useGameStore from "../store/gameStore";

function WordReveal() {
  const navigate = useNavigate();

  const assignedPlayers = useGameStore(
    (state) => state.assignedPlayers
  );

  const currentPlayerIndex = useGameStore(
    (state) => state.currentPlayerIndex
  );

  const gameStatus = useGameStore(
    (state) => state.gameStatus
  );

  const nextPlayer = useGameStore(
    (state) => state.nextPlayer
  );

  const [stage, setStage] = useState("pass");
  const [hasSeenWord, setHasSeenWord] = useState(false);

  const currentPlayer = assignedPlayers[currentPlayerIndex];

  // Hide the secret word when switching browser tabs
  useEffect(() => {
    const hideWord = () => {
      if (document.hidden) {
        setStage((previous) =>
          previous === "revealed" ? "hidden" : previous
        );
      }
    };

    document.addEventListener("visibilitychange", hideWord);

    return () => {
      document.removeEventListener("visibilitychange", hideWord);
    };
  }, []);

  if (gameStatus === "discussion") {
    return <Navigate to="/discussion" replace />;
  }

  if (!currentPlayer || gameStatus !== "reveal") {
    return <Navigate to="/" replace />;
  }

  const revealWord = () => {
    setStage("revealed");
    setHasSeenWord(true);
  };

  const handleNextPlayer = () => {
    if (!hasSeenWord || stage !== "hidden") return;

    const isLastPlayer =
      currentPlayerIndex === assignedPlayers.length - 1;

    setStage("pass");
    setHasSeenWord(false);

    nextPlayer();

    if (isLastPlayer) {
      navigate("/discussion", { replace: true });
    }
  };

  const progress = ((currentPlayerIndex + 1) / assignedPlayers.length) * 100;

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
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="content-card animate-slide-up"
        >

          {/* Progress */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="text-center mb-10"
          >

            <p className="text-purple-400 text-sm font-semibold tracking-widest">
              SECRET WORD DISTRIBUTION
            </p>

            <p className="text-gray-400 mt-2">
              Player {currentPlayerIndex + 1} of {assignedPlayers.length}
            </p>

            <div className="w-full h-2 bg-[#1a1a2e] rounded-full mt-4 overflow-hidden">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full"
              />
            </div>

          </motion.div>

          {/* Player name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-4xl font-black text-center mb-8 bg-gradient-to-r from-white via-purple-300 to-pink-300 bg-clip-text text-transparent"
          >
            {currentPlayer.name}
          </motion.h1>

          {/* Pass device */}
          <AnimatePresence mode="wait">
            {stage === "pass" && (
              <motion.div
                key="pass"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-8 text-center"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="w-24 h-24 mx-auto mb-6 relative"
                >
                  <div className="w-full h-full rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <Smartphone size={64} className="text-purple-400" />
                  </div>
                  <div className="absolute inset-0 rounded-3xl border-2 border-purple-500/30 animate-pulse" />
                </motion.div>

                <h2 className="text-2xl font-bold mb-3">
                  Pass the Phone
                </h2>

                <p className="text-gray-400 mb-8 max-w-sm mx-auto">
                  Give the device to <span className="text-white font-semibold">{currentPlayer.name}</span>.
                  Make sure nobody else is looking.
                </p>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ y: -2 }}
                  onClick={() => setStage("hidden")}
                  className="glass-btn glass-btn-primary glass-btn-full glass-btn-lg"
                >
                  I am {currentPlayer.name}
                  <ArrowRight size={20} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hidden word */}
          <AnimatePresence mode="wait">
            {stage === "hidden" && (
              <motion.div
                key="hidden"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-8 text-center"
              >
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-20 h-20 mx-auto mb-6 relative"
                >
                  <div className="w-full h-full rounded-2xl bg-gradient-to-br from-purple-500/15 to-pink-500/15 flex items-center justify-center">
                    <Lock size={48} className="text-purple-400" />
                  </div>
                </motion.div>

                <h2 className="text-xl font-bold mb-2">
                  Your Word is Hidden
                </h2>

                <p className="text-gray-400 mb-8">
                  Don't let anyone see your secret word.
                </p>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ y: -2 }}
                  onClick={revealWord}
                  className="glass-btn glass-btn-primary glass-btn-full glass-btn-lg mb-4"
                >
                  <Eye size={20} />
                  Reveal Word
                </motion.button>

                {hasSeenWord && (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    whileHover={{ y: -2 }}
                    onClick={handleNextPlayer}
                    className="glass-btn glass-btn-ghost glass-btn-full glass-btn-lg"
                  >
                    {currentPlayerIndex === assignedPlayers.length - 1
                      ? "Start Discussion"
                      : "Next Player"}
                    <ArrowRight size={20} />
                  </motion.button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Revealed word */}
          <AnimatePresence mode="wait">
            {stage === "revealed" && (
              <motion.div
                key="revealed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card-strong p-8 text-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-pink-500/10" />
                <div className="relative z-10">

                  {currentPlayer.role === "mrWhite" ? (
                    <>
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-24 h-24 mx-auto mb-6"
                      >
                        <div className="w-full h-full rounded-3xl bg-gradient-to-br from-gray-500/20 to-gray-600/20 flex items-center justify-center">
                          <Ghost size={64} className="text-gray-300" />
                        </div>
                      </motion.div>

                      <h2 className="text-3xl font-black mb-4 bg-gradient-to-r from-gray-300 to-gray-500 bg-clip-text text-transparent">
                        You are Mr. White
                      </h2>

                      <p className="text-gray-400 mb-8 max-w-sm mx-auto">
                        You have no secret word. Listen carefully
                        and pretend you know the word.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-gray-400 text-sm tracking-wider uppercase mb-3">
                        Your Secret Word
                      </p>

                      <motion.h2
                        initial={{ opacity: 0, y: 30, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                        className="text-6xl font-black mb-8 break-words bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent select-none"
                      >
                        {currentPlayer.word}
                      </motion.h2>

                      <p className="text-gray-400 text-sm mb-8">
                        Remember your word and keep it secret.
                      </p>
                    </>
                  )}

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    whileHover={{ y: -2 }}
                    onClick={() => setStage("hidden")}
                    className="glass-btn glass-btn-primary glass-btn-full glass-btn-lg"
                  >
                    <EyeOff size={20} />
                    Hide Word
                  </motion.button>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </motion.div>
    </div>
  );
}

export default WordReveal;