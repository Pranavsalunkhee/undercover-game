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

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
        className="page-content safe-top safe-bottom"
      >
        <div className="content-card animate-slide-up stagger-1 space-y-lg">

          {/* Game logo */}
          <div className="flex flex-col items-center space-y-4">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative"
            >
              <div className="avatar-2xl relative">
                <Fingerprint size={40} className="relative z-10" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/40 to-pink-500/40 blur-xl -z-10 animate-pulse" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-4xl font-black tracking-wider text-center"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
                UNDER
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 ml-1">
                COVER
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-base text-gray-300 text-center max-w-xs"
            >
              Everyone has a secret. Can you find the imposters?
            </motion.p>

            {/* Stats badges */}
            {(completedGames > 0 || gameNumber > 1) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex items-center gap-2 flex-wrap justify-center"
              >
                <div className="badge badge-primary">
                  <Trophy size={12} />
                  {completedGames} Games
                </div>
                <div className="badge">
                  <Sparkles size={12} />
                  Game #{gameNumber}
                </div>
              </motion.div>
            )}

          </div>

          {/* Main Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5, staggerChildren: 0.08 }}
            className="space-y-3 w-full"
          >

            {/* Resume existing session */}
            {hasActiveSession && (
              <motion.button
                whileTap={{ scale: 0.97 }}
                whileHover={{ y: -2 }}
                onClick={handleResume}
                className="btn btn-primary btn-full btn-lg animate-scale-in"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <RotateCcw size={20} />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-bold text-base">Resume Session</p>
                    <p className="text-white/70 text-xs mt-0.5">
                      Game {gameNumber || 1} • {completedGames || 0} games completed
                    </p>
                  </div>
                  <ChevronRight size={20} className="opacity-80" />
                </div>
              </motion.button>
            )}

            {/* Start new game */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ y: -2 }}
              onClick={handleNewGame}
              className="btn btn-primary btn-full btn-lg animate-scale-in"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Play size={20} />
                </div>
                <span className="font-bold text-base">
                  {hasActiveSession ? "New Session" : "Start Game"}
                </span>
                <ChevronRight size={20} className="opacity-80 ml-auto" />
              </div>
            </motion.button>

            {/* How to play */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ y: -2 }}
              onClick={() => navigate("/how-to-play")}
              className="btn btn-secondary btn-full btn-md animate-scale-in"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <BookOpen size={20} className="text-purple-400" />
                </div>
                <span className="font-medium text-base">How to Play</span>
                <ChevronRight size={18} className="text-gray-400 ml-auto" />
              </div>
            </motion.button>

            {/* Settings */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ y: -2 }}
              onClick={() => navigate("/settings")}
              className="btn btn-secondary btn-full btn-md animate-scale-in"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <Settings size={20} className="text-purple-400" />
                </div>
                <span className="font-medium text-base">Settings</span>
                <ChevronRight size={18} className="text-gray-400 ml-auto" />
              </div>
            </motion.button>

          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="mt-8 text-center space-y-1"
          >
            <p className="text-gray-500 text-xs">
              Offline Party Game
            </p>
            <p className="text-gray-600 text-xs">
              One Device • Multiple Friends • Unlimited Fun
            </p>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}

export default Home;