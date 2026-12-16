import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Crosshair,
  UserX,
  Shield,
  Fingerprint,
  Ghost,
  ArrowRight,
  RotateCcw,
  Target,
  CheckCircle,
} from "lucide-react";

import useGameStore from "../store/gameStore";
import MidGamePlayerManager from "../components/MidGamePlayerManager";

// Import sounds
import cheerSound from "../Sounds/cheer.mp3";
import awwwSound from "../Sounds/Awww.mp3";

const roleNames = {
  civilian: "Civilian",
  undercover: "Undercover",
  mrWhite: "Mr. White",
};

const roleColors = {
  civilian: "text-green-400",
  undercover: "text-red-400",
  mrWhite: "text-gray-200",
};

const roleIcons = {
  civilian: Shield,
  undercover: Fingerprint,
  mrWhite: Ghost,
};

const roleGradients = {
  civilian: 'from-green-500 to-emerald-500',
  undercover: 'from-red-500 to-rose-500',
  mrWhite: 'from-gray-400 to-gray-600',
};

function Elimination() {
  const {
    assignedPlayers,
    currentRound,
    gameStatus,
    lastEliminated,
    winner,
    eliminatePlayer,
    continueAfterElimination,
    discussAgain,
  } = useGameStore();

  const [selectedPlayer, setSelectedPlayer] =
    useState(null);

  const [showConfirm, setShowConfirm] =
    useState(false);

  // Play sound when elimination result is shown
  useEffect(() => {
    if (gameStatus === "eliminationResult" && lastEliminated) {
      const audio = new Audio(
        lastEliminated.role === "undercover" ? cheerSound : awwwSound
      );
      audio.volume = 0.5;
      audio.play().catch(() => {
        // Ignore autoplay errors
      });
    }
  }, [gameStatus, lastEliminated]);

  if (gameStatus === "mrWhiteGuess") {
    return <Navigate to="/guess" replace />;
  }

  if (gameStatus === "finished") {
    return <Navigate to="/results" replace />;
  }

  if (gameStatus === "discussion") {
    return <Navigate to="/discussion" replace />;
  }

  if (
    gameStatus !== "elimination" &&
    gameStatus !== "eliminationResult"
  ) {
    return <Navigate to="/" replace />;
  }

  const activePlayers = assignedPlayers.filter(
    (player) => player.isAlive
  );

  const handleEliminate = () => {
    if (!selectedPlayer) return;

    eliminatePlayer(selectedPlayer.id);

    setShowConfirm(false);
    setSelectedPlayer(null);
  };

  // Show eliminated player's actual role
  if (
    gameStatus === "eliminationResult" &&
    lastEliminated
  ) {
    const RoleIcon =
      roleIcons[lastEliminated.role];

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
              transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="w-28 h-28 mx-auto mb-6 relative"
            >
              <div className="w-full h-full rounded-3xl bg-gradient-to-br from-red-500/30 to-rose-500/30 flex items-center justify-center">
                <UserX size={60} className="text-red-400" />
              </div>
              <div className="absolute inset-0 rounded-3xl border-2 border-red-500/40 animate-pulse" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-gray-400 text-lg"
            >
              Player Eliminated
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="text-4xl font-black mt-3 bg-gradient-to-r from-white to-red-300 bg-clip-text text-transparent"
            >
              {lastEliminated.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="card card-strong card-xl mt-8 relative overflow-hidden"
            >
              <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${roleGradients[lastEliminated.role]})` }} opacity="0.1" />
              <div className="relative z-10">
                <RoleIcon
                  size={70}
                  className={`mx-auto ${roleColors[lastEliminated.role]}`}
                />

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="text-gray-400 mt-4"
                >
                  Their actual role was
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.55, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                  className={`text-4xl font-black mt-3 ${roleColors[lastEliminated.role]}`}
                >
                  {roleNames[lastEliminated.role]}
                </motion.h2>
              </div>
            </motion.div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ y: -2 }}
              onClick={continueAfterElimination}
              className="btn btn-primary btn-full btn-lg mt-8"
            >
              {winner ? "View Results" : "Next Round"}
              <ArrowRight size={22} />
            </motion.button>

          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Animated Background */}
      <div className="bg-animated" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="page-content safe-top safe-bottom flex flex-col"
      >

        <div className="content-card w-full flex-1 overflow-y-auto animate-slide-up">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="text-center mb-8"
          >

            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="text-purple-400 font-bold tracking-widest text-sm"
            >
              ROUND {currentRound}
            </motion.p>

            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="w-20 h-20 mx-auto mt-4 mb-4 relative"
            >
              <div className="w-full h-full rounded-3xl bg-gradient-to-br from-red-500/20 to-rose-500/20 flex items-center justify-center">
                <Crosshair size={44} className="text-red-400" />
              </div>
              <div className="absolute inset-0 rounded-3xl border-2 border-red-500/30 animate-pulse" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="text-4xl font-black bg-gradient-to-r from-white to-red-300 bg-clip-text text-transparent"
            >
              Eliminate a Player
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-gray-400 mt-3 max-w-sm mx-auto"
            >
              Discuss and vote in person, then select
              the most suspicious player.
            </motion.p>

          </motion.div>

          {/* Player selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            className="grid grid-cols-2 gap-3 mb-6"
          >

            {assignedPlayers.map((player) => (
              <motion.button
                key={player.id}
                disabled={!player.isAlive}
                whileTap={{ scale: 0.98 }}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedPlayer(player)}
                className={`relative rounded-2xl p-5 text-center border-2 transition cursor-pointer group ${!player.isAlive
                  ? "opacity-40 bg-[#1d1d30] border-transparent cursor-not-allowed"
                  : selectedPlayer?.id === player.id
                  ? "bg-red-500/10 border-red-500/50 shadow-lg shadow-red-500/10"
                  : "card"
                }`}
              >

                {/* Alive/Eliminated indicator */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: player.isAlive ? 1 : 0 }}
                  transition={{ delay: 0.1, type: "spring", stiffness: 260, damping: 20 }}
                  className="absolute -top-3 -right-3 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: player.isAlive ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' }}
                >
                  {player.isAlive ? (
                    <CheckCircle size={10} className="text-white" />
                  ) : (
                    <UserX size={10} className="text-white" />
                  )}
                </motion.div>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 20 }}
                  className="w-14 h-14 mx-auto mb-3 relative"
                >
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <span className="text-xl font-black text-purple-400">
                      {player.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  {selectedPlayer?.id === player.id && (
                    <div className="absolute inset-0 rounded-full border-2 border-red-500 animate-pulse" />
                  )}
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                  className="font-semibold text-lg break-words"
                >
                  {player.name}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.3 }}
                  className={`text-xs mt-2 ${player.isAlive ? "text-green-400" : "text-red-400"}`}
                >
                  {player.isAlive ? "Alive" : "Eliminated"}
                </motion.p>

                {!player.isAlive && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.3 }}
                    className="text-gray-400 text-xs mt-1"
                  >
                    {roleNames[player.role]}
                  </motion.p>
                )}

                {/* Selection ring */}
                <AnimatePresence>
                  {selectedPlayer?.id === player.id && player.isAlive && (
                    <motion.div
                      key="ring"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute inset-0 rounded-2xl border-2 border-red-500/50 animate-pulse pointer-events-none"
                    />
                  )}
                </AnimatePresence>

              </motion.button>
            ))}

          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.4 }}
            className="text-center text-gray-400 text-sm mb-6"
          >
            {activePlayers.length} players remaining
          </motion.p>

          {/* Eliminate button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ y: -2 }}
            disabled={!selectedPlayer}
            onClick={() => setShowConfirm(true)}
            className="btn btn-danger btn-full btn-lg mb-4"
          >
            <UserX size={20} />
            Eliminate {selectedPlayer?.name || "Player"}
          </motion.button>

          {/* Tie button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ y: -2 }}
            onClick={discussAgain}
            className="btn btn-secondary btn-full btn-lg mb-4"
          >
            <RotateCcw size={18} />
            Tie? Discuss Again
          </motion.button>

          {/* Manage Players Mid-Game */}
          <MidGamePlayerManager />

        </div>

        {/* Confirmation modal */}
        <AnimatePresence>
          {showConfirm && selectedPlayer && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="modal-overlay"
            >

              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                role="dialog"
                aria-modal="true"
                className="modal w-full max-w-sm"
              >

                <div className="p-6 text-center">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                    className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-red-500/30 to-rose-500/30 flex items-center justify-center"
                  >
                    <UserX size={36} className="text-red-400" />
                  </motion.div>

                  <h2 className="text-xl font-bold mb-3">
                    Confirm Elimination
                  </h2>

                  <p className="text-gray-400 mt-3">
                    Are you sure you want to eliminate{" "}
                    <span className="text-white font-semibold">{selectedPlayer.name}</span>?
                  </p>
                </div>

                <div className="px-6 pb-6 flex flex-col gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleEliminate}
                    className="btn btn-danger btn-full btn-lg"
                  >
                    Confirm Elimination
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowConfirm(false)}
                    className="btn btn-secondary btn-full btn-lg"
                  >
                    Cancel
                  </motion.button>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}

export default Elimination;