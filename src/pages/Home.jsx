import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Fingerprint,
  Play,
  BookOpen,
  Settings,
  ChevronRight,
  RotateCcw,
  Trophy,
  Sparkles,
} from "lucide-react";

import useGameStore from "../store/gameStore";

function Home() {
  const navigate = useNavigate();

  const gameStatus = useGameStore(
    (state) => state.gameStatus
  );

  const gameNumber = useGameStore(
    (state) => state.gameNumber
  );

  const completedGames = useGameStore(
    (state) => state.completedGames
  );

  const resetGame = useGameStore(
    (state) => state.resetGame
  );

  // Routes for resuming an existing game
  const sessionRoutes = {
    reveal: "/reveal",
    discussion: "/discussion",
    elimination: "/elimination",
    eliminationResult: "/elimination",
    mrWhiteGuess: "/guess",
    finished: "/results",
  };

  const hasActiveSession = Boolean(
    sessionRoutes[gameStatus]
  );

  // Resume existing session
  const handleResume = () => {
    if (hasActiveSession) {
      navigate(sessionRoutes[gameStatus]);
    }
  };

  // Start a new gaming session
  const handleNewGame = () => {
    if (hasActiveSession) {
      const confirmed = window.confirm(
        "Starting a new session will reset your current scores. Do you want to continue?"
      );

      if (!confirmed) return;
    }

    resetGame();
    navigate("/players");
  };

  return (
    <div className="page-container">
      {/* Animated Background */}
      <div className="bg-animated" aria-hidden="true" />

      {/* Floating Particles */}
      <div className="particles" aria-hidden="true">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${10 + (i * 7.5)}%`,
              animationDelay: `${i * 0.6}s`,
              animationDuration: `${6 + (i % 3) * 2}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
        className="page-content safe-top safe-bottom"
      >
        <div className="content-card animate-slide-up stagger-1">

          {/* Game logo */}
          <div className="flex flex-col items-center mb-10">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative"
            >
              <div className="glass-avatar-2xl relative">
                <Fingerprint size={48} className="relative z-10" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/40 to-pink-500/40 blur-xl -z-10 animate-pulse" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-5xl font-black tracking-wider mt-6 text-center"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
                UNDER
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 ml-2">
                COVER
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-lg text-gray-300 mt-3 text-center max-w-xs"
            >
              Everyone has a secret. Can you find the imposters?
            </motion.p>

            {/* Stats badges */}
            {(completedGames > 0 || gameNumber > 1) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex items-center gap-3 mt-6 flex-wrap justify-center"
              >
                <div className="glass-badge glass-badge-primary">
                  <Trophy size={14} />
                  {completedGames} Games
                </div>
                <div className="glass-badge">
                  <Sparkles size={14} />
                  Game #{gameNumber}
                </div>
              </motion.div>
            )}

          </div>

          {/* Main Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5, staggerChildren: 0.1 }}
            className="space-y-4 w-full"
          >

            {/* Resume existing session */}
            {hasActiveSession && (
              <motion.button
                whileTap={{ scale: 0.97 }}
                whileHover={{ y: -2 }}
                onClick={handleResume}
                className="glass-btn glass-btn-primary glass-btn-full glass-btn-lg animate-scale-in"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <RotateCcw size={22} />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-bold text-lg">Resume Session</p>
                    <p className="text-white/70 text-sm mt-0.5">
                      Game {gameNumber || 1} • {completedGames || 0} games completed
                    </p>
                  </div>
                  <ChevronRight size={22} className="opacity-80" />
                </div>
              </motion.button>
            )}

            {/* Start new game */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ y: -2 }}
              onClick={handleNewGame}
              className="glass-btn glass-btn-primary glass-btn-full glass-btn-lg animate-scale-in"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Play size={22} />
                </div>
                <span className="font-bold text-lg">
                  {hasActiveSession ? "New Session" : "Start Game"}
                </span>
                <ChevronRight size={22} className="opacity-80 ml-auto" />
              </div>
            </motion.button>

            {/* How to play */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ y: -2 }}
              onClick={() => navigate("/how-to-play")}
              className="glass-btn glass-btn-ghost glass-btn-full glass-btn-lg animate-scale-in"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <BookOpen size={22} className="text-purple-400" />
                </div>
                <span className="font-medium text-lg">How to Play</span>
                <ChevronRight size={20} className="text-gray-400 ml-auto" />
              </div>
            </motion.button>

            {/* Settings */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ y: -2 }}
              onClick={() => navigate("/settings")}
              className="glass-btn glass-btn-ghost glass-btn-full glass-btn-lg animate-scale-in"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <Settings size={22} className="text-purple-400" />
                </div>
                <span className="font-medium text-lg">Settings</span>
                <ChevronRight size={20} className="text-gray-400 ml-auto" />
              </div>
            </motion.button>

          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="mt-12 text-center"
          >
            <p className="text-gray-500 text-sm">
              Offline Party Game
            </p>
            <p className="text-gray-600 text-sm mt-1">
              One Device • Multiple Friends • Unlimited Fun
            </p>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}

export default Home;