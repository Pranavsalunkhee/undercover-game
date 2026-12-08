import { useNavigate, Navigate } from "react-router-dom";
import { motion } from "motion/react";

import {
  Users,
  MessageCircle,
  ArrowRight,
  Crown,
  Mic,
} from "lucide-react";

import useGameStore from "../store/gameStore";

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

const activePlayers = assignedPlayers.filter(
  (player) => player.isAlive
);

const orderedPlayers = speakingOrder
  .map((id) =>
    activePlayers.find((player) => player.id === id)
  )
  .filter(Boolean);

const startingPlayer = orderedPlayers[0];

 if (gameStatus === "elimination") {
  return <Navigate to="/elimination" replace />;
}

if (gameStatus !== "discussion") {
  return <Navigate to="/" replace />;
}

 const handleElimination = () => {
  useGameStore.setState({
    gameStatus: "elimination",
  });


  navigate("/elimination", { replace: true });
};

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
              className="glass-card-strong p-6 text-center mb-8 relative overflow-hidden"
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
                  className="glass-card p-4 group"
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
                        className="glass-badge glass-badge-warning text-xs font-bold px-3 py-1"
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
            className="glass-card p-4 text-center mb-8"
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
            className="glass-btn glass-btn-primary glass-btn-full glass-btn-lg"
          >
            Proceed to Elimination
            <ArrowRight size={22} />
          </motion.button>

        </div>
      </motion.div>
    </div>
  );
}

export default Discussion;