import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Users,
  ArrowRight,
} from "lucide-react";

import useGameStore from "../store/gameStore";

function PlayerSetup() {
  const navigate = useNavigate();

  const savedPlayers = useGameStore(
    (state) => state.players
  );

  const setPlayers = useGameStore(
    (state) => state.setPlayers
  );

  const [players, updatePlayers] = useState(
    savedPlayers.length >= 3
      ? savedPlayers
      : ["", "", ""]
  );

  const [error, setError] = useState("");

  // Add a new player
  const addPlayer = () => {
    if (players.length >= 20) return;

    updatePlayers([...players, ""]);
    setError("");
  };

  // Update player name
  const updatePlayerName = (index, name) => {
    const updated = [...players];

    updated[index] = name;

    updatePlayers(updated);
    setError("");
  };

  // Remove a player
  const removePlayer = (index) => {
    if (players.length <= 3) return;

    updatePlayers(
      players.filter((_, i) => i !== index)
    );

    setError("");
  };

  // Validate and continue
  const handleContinue = () => {
    const cleanedPlayers = players.map(
      (player) => player.trim()
    );

    if (cleanedPlayers.some((name) => !name)) {
      setError("Please enter all player names.");
      return;
    }

    const uniqueNames = new Set(
      cleanedPlayers.map((name) =>
        name.toLowerCase()
      )
    );

    if (uniqueNames.size !== cleanedPlayers.length) {
      setError("Player names must be unique.");
      return;
    }

    setPlayers(cleanedPlayers);

    navigate("/setup");
  };

  const validCount = players.filter(p => p.trim()).length;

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

        <div className="content-card w-full animate-slide-up flex flex-col" style={{ maxHeight: '100vh', overflow: 'hidden' }}>

          {/* Header */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gray-400 hover:text-white cursor-pointer btn btn-ghost btn-sm mb-4"
          >
            <ArrowLeft size={18} />
            <span className="font-medium text-sm">Back</span>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="flex items-center gap-2 mb-3"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
              <Users size={22} />
            </div>

            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-2xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
            >
              Add Players
            </motion.h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="text-gray-400 text-sm mb-4"
          >
            Add the friends joining this game. Minimum 3 players.
          </motion.p>

          {/* Player count indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="card card-md mb-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <Users size={16} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Players Added</p>
                  <p className="text-xl font-bold text-white">{validCount} / 20</p>
                </div>
              </div>
              <div className="progress flex-1 mx-3 max-w-xs">
                <motion.div
                  className="progress-fill"
                  animate={{ width: `${Math.min((validCount / 20) * 100, 100)}%` }}
                  transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                />
              </div>
            </div>
          </motion.div>

          {/* Player inputs - scrollable */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="space-y-2 flex-1 overflow-y-auto pr-1"
          >
            <AnimatePresence>
              {players.map((player, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10, x: -10 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  exit={{ opacity: 0, x: 10, height: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.03 }}
                  className="card card-sm"
                >
                  <div className="flex items-center gap-2">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-8 h-8 shrink-0 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm"
                    >
                      {index + 1}
                    </motion.div>

                    <input
                      type="text"
                      value={player}
                      onChange={(e) =>
                        updatePlayerName(
                          index,
                          e.target.value
                        )
                      }
                      placeholder={`Player ${index + 1}`}
                      aria-label={`Player ${index + 1} name`}
                      maxLength={20}
                      autoComplete="off"
                      className="input input-md flex-1 min-w-0 text-sm"
                    />

                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      whileHover={{ scale: 1.1 }}
                      onClick={() => removePlayer(index)}
                      disabled={players.length <= 3}
                      aria-label={`Remove player ${index + 1}`}
                      className="btn btn-ghost btn-sm p-1.5 text-red-400 hover:text-red-300 disabled:opacity-20 disabled:cursor-not-allowed flex-shrink-0"
                    >
                      <Trash2 size={14} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Add player */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            whileHover={{ y: -2 }}
            onClick={addPlayer}
            disabled={players.length >= 20}
            className="btn btn-secondary btn-full btn-md mb-3"
          >
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
              <Plus size={18} className="text-purple-400" />
            </div>
            <span className="font-medium text-base">Add Player</span>
          </motion.button>

          {/* Error message */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.p
                key="error"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="badge badge-danger text-xs w-full text-center mb-3"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Continue */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ y: -2 }}
            onClick={handleContinue}
            disabled={!validCount || validCount < 3 || validCount !== players.filter(p => p.trim()).length || new Set(players.map(p => p.trim().toLowerCase())).size !== players.filter(p => p.trim()).length}
            className="btn btn-primary btn-full btn-lg"
          >
            <span className="font-bold text-base">Continue</span>
            <ArrowRight size={20} />
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="text-center text-gray-500 text-xs mt-2"
          >
            Minimum 3 players required
          </motion.p>

        </div>
      </motion.div>
    </div>
  );
}

export default PlayerSetup;