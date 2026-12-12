import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

import {
  Users,
  MessageCircle,
  ArrowRight,
  Crown,
  Mic,
  Eye,
  Lock,
  X,
} from "lucide-react";

import useGameStore from "../store/gameStore";
import MidGamePlayerManager from "../components/MidGamePlayerManager";

function Discussion() {
  const navigate = useNavigate();
  const gameNumber = useGameStore(
  (state) => state.gameNumber
);

const assignedPlayers = useGameStore(
  (state) => state.assignedPlayers
);

const currentRound = useGameStore(
  (state) => state.currentRound
);

const speakingOrder = useGameStore(
  (state) => state.speakingOrder
);

const gameStatus = useGameStore(
  (state) => state.gameStatus
);

const startElimination = useGameStore(
  (state) => state.startElimination
);

const activePlayers = assignedPlayers.filter(
  (player) => player.isAlive
);

const orderedPlayers = speakingOrder
  .map((id) =>
    activePlayers.find((player) => player.id === id)
  )
  .filter(Boolean);

const startingPlayer = orderedPlayers[0];

const [showWordModal, setShowWordModal] = useState(false);
const [selectedPlayerId, setSelectedPlayerId] = useState(null);
const [showConfirmView, setShowConfirmView] = useState(false);
const [pendingPlayerId, setPendingPlayerId] = useState(null);

 if (gameStatus === "elimination") {
  return <Navigate to="/elimination" replace />;
}

if (gameStatus !== "discussion") {
  return <Navigate to="/" replace />;
}

 const handleElimination = () => {
  startElimination();
  navigate("/elimination", { replace: true });
};

const handleViewMyWord = () => {
  setShowWordModal(true);
  setSelectedPlayerId(null);
};

const handleSelectPlayer = (playerId) => {
  setPendingPlayerId(playerId);
  setShowConfirmView(true);
};

const confirmViewWord = () => {
  if (pendingPlayerId) {
    setSelectedPlayerId(pendingPlayerId);
    setPendingPlayerId(null);
  }
  setShowConfirmView(false);
};

const cancelViewWord = () => {
  setPendingPlayerId(null);
  setShowConfirmView(false);
};

const closeWordModal = () => {
  setShowWordModal(false);
  setSelectedPlayerId(null);
};

return (
  <>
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

          {/* Round number */}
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
              GAME {gameNumber} • ROUND {currentRound}
            </motion.p>

            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative w-20 h-20 mx-auto mt-4 mb-4"
            >
              <div className="w-full h-full rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                <MessageCircle size={40} className="text-purple-400" />
              </div>
              <div className="absolute inset-0 rounded-3xl border-2 border-purple-500/30 animate-pulse" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="text-4xl font-black bg-gradient-to-r from-white via-purple-300 to-pink-300 bg-clip-text text-transparent"
            >
              Discussion Time
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-gray-400 mt-3 max-w-sm mx-auto"
            >
              Describe your secret word without saying it.
              Find the suspicious players.
            </motion.p>

          </motion.div>

          {/* Starting player */}
          {startingPlayer && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="card card-strong p-6 text-center mb-8 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-pink-500/10" />
              <div className="relative z-10">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="w-16 h-16 mx-auto mb-3 relative"
                >
                  <div className="w-full h-full rounded-2xl bg-gradient-to-br from-yellow-500/30 to-orange-500/30 flex items-center justify-center">
                    <Crown size={32} className="text-yellow-400" />
                  </div>
                </motion.div>

                <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">
                  First to Speak
                </p>

                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  className="text-3xl font-black bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent"
                >
                  {startingPlayer.name}
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: '60px' }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="w-14 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mx-auto mt-3" />
              </div>
            </motion.div>
          )}

          {/* Speaking order */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="mb-8"
          >

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Users size={18} className="text-purple-400" />
              </div>

              <h2 className="font-semibold text-lg">Speaking Order</h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.08 }}
              className="space-y-3"
            >
              {orderedPlayers.map((player, index) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="card card-md group"
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-bold"
                      style={{
                        background: index === 0
                          ? 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)'
                          : 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)'
                      }}
                    >
                      {index + 1}
                    </motion.div>

                    <span className="flex-1 font-medium text-lg">{player.name}</span>

                    {index === 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="badge badge-warning text-xs font-bold px-3 py-1"
                      >
                        <Mic size={10} className="mr-1" />
                        Starts
                      </motion.span>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Active players count */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="card card-md text-center mb-8"
          >
            <p className="text-gray-400 text-sm">Active Players</p>

            <motion.p
              key={activePlayers.length}
              className="text-3xl font-black mt-1 bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent"
            >
              {activePlayers.length} / {assignedPlayers.length}
            </motion.p>
          </motion.div>

          {/* Proceed to elimination */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ y: -2 }}
            onClick={handleElimination}
            className="btn btn-primary btn-full btn-lg mb-4"
          >
            Proceed to Elimination
            <ArrowRight size={22} />
          </motion.button>

          {/* View My Word */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ y: -2 }}
            onClick={handleViewMyWord}
            className="btn btn-secondary btn-full btn-md mb-4"
          >
            <Eye size={18} />
            Forgot Your Word? View It Here
          </motion.button>

          {/* Manage Players Mid-Game */}
          <MidGamePlayerManager />

        </div>
      </motion.div>
    </div>

    {/* View Word Modal */}
    <AnimatePresence>
      {showWordModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-overlay"
          onClick={closeWordModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Confirmation Modal */}
            {showConfirmView && pendingPlayerId && (
              <div className="p-6 text-center">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                  className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center"
                >
                  <Eye size={32} className="text-purple-400" />
                </motion.div>

                <h2 className="text-xl font-bold mb-2">Confirm View</h2>

                <p className="text-gray-400 mt-3">
                  Are you sure you want to reveal your word?
                  <br />
                  <span className="text-white font-semibold">{(assignedPlayers.find(p => p.id === pendingPlayerId) || {name: 'Player'}).name}</span>
                  {' '}others might see it!
                </p>

                <div className="mt-6 flex gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={cancelViewWord}
                    className="btn btn-secondary btn-full btn-md flex-1"
                  >
                    No, Go Back
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={confirmViewWord}
                    className="btn btn-primary btn-full btn-md flex-1"
                  >
                    Yes, Show My Word
                  </motion.button>
                </div>
              </div>
            )}

            {/* Player selection / Word reveal screens */}
            {!showConfirmView && !selectedPlayerId && (
              // Player selection screen
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">View Your Word</h2>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={closeWordModal}
                    className="btn btn-ghost btn-sm p-2"
                  >
                    <X size={20} />
                  </motion.button>
                </div>

                <p className="text-gray-400 text-sm mb-6 text-center">
                  Select your name to reveal your secret word
                </p>

                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {activePlayers.map((player) => (
                    <motion.button
                      key={player.id}
                      whileTap={{ scale: 0.98 }}
                      whileHover={{ y: -2 }}
                      onClick={() => handleSelectPlayer(player.id)}
                      className="card card-md flex items-center gap-4 text-left w-full"
                    >
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        <span className="text-xl font-black text-white">
                          {player.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{player.name}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">
                          Tap to reveal your word
                        </p>
                      </div>
                      <Eye size={20} className="text-purple-400" />
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {!showConfirmView && selectedPlayerId && (
              // Word reveal screen
              <div className="p-6 text-center relative">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedPlayerId(null)}
                  className="absolute top-4 left-4 btn btn-ghost btn-sm p-2"
                >
                  <X size={20} />
                </motion.button>

                <div className="mb-6">
                  {(() => {
                    const player = assignedPlayers.find(p => p.id === selectedPlayerId);
                    if (!player) return null;

                    if (player.role === "mrWhite") {
                      return (
                        <>
                          <div className="w-24 h-24 mx-auto mb-4 relative">
                            <div className="w-full h-full rounded-3xl bg-gradient-to-br from-gray-500/20 to-gray-600/20 flex items-center justify-center">
                              <Ghost size={64} className="text-gray-300" />
                            </div>
                          </div>
                          <h2 className="text-3xl font-black mb-3 bg-gradient-to-r from-gray-300 to-gray-500 bg-clip-text text-transparent">
                            You are Mr. White
                          </h2>
                          <p className="text-gray-400 max-w-sm mx-auto">
                            You have no secret word. Listen carefully and pretend you know the word.
                          </p>
                        </>
                      );
                    } else {
                      const roleColors = {
                        civilian: "from-green-500 to-emerald-500",
                        undercover: "from-red-500 to-rose-500",
                      };

                      return (
                        <>
                          <div className="w-24 h-24 mx-auto mb-4 relative">
                            <div className={`w-full h-full rounded-3xl bg-gradient-to-br ${roleColors[player.role]} flex items-center justify-center`} style={{ opacity: 0.3 }}>
                              <Lock size={48} className="text-white" />
                            </div>
                          </div>
                          <p className="text-gray-400 text-sm tracking-wider uppercase mb-2">
                            Your Secret Word
                          </p>
                          <motion.h2
                            initial={{ opacity: 0, y: 30, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                            className="text-5xl font-black mb-6 break-words bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent select-none"
                          >
                            {player.word}
                          </motion.h2>
                          <p className="text-gray-400 text-sm">
                            Remember your word and keep it secret.
                          </p>
                        </>
                      );
                    }
                  })()}
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedPlayerId(null)}
                  className="btn btn-secondary btn-full btn-md"
                >
                  Choose Another Player
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  </>
);
}

export default Discussion;