import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  UserPlus,
  UserMinus,
  UserCheck,
  UserX,
  Plus,
  Trash2,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import useGameStore from "../store/gameStore";

function MidGamePlayerManager() {
  const {
    assignedPlayers,
    gameStatus,
    playerLeft,
    playerRejoined,
    addPlayerMidGame,
    leftPlayers,
  } = useGameStore();

  const [showModal, setShowModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPlayerName, setNewPlayerName] = useState("");
  const [addError, setAddError] = useState("");

  const activePlayers = assignedPlayers.filter(p => p.isAlive && !p.hasLeft);
  const leftPlayersList = assignedPlayers.filter(p => p.hasLeft);
  const eliminatedPlayers = assignedPlayers.filter(p => !p.isAlive && !p.hasLeft);

  const canManagePlayers = ["discussion", "elimination", "reveal", "eliminationResult", "mrWhiteGuess"].includes(gameStatus);

  if (!canManagePlayers) return null;

  const handlePlayerLeave = (playerId) => {
    if (window.confirm("This player will leave the game. Their score will be preserved but they won't earn points this round. Continue?")) {
      playerLeft(playerId);
    }
  };

  const handlePlayerRejoin = (playerId) => {
    playerRejoined(playerId);
  };

  const handleAddPlayer = () => {
    if (!newPlayerName.trim()) {
      setAddError("Please enter a name");
      return;
    }

    try {
      addPlayerMidGame(newPlayerName.trim());
      setNewPlayerName("");
      setShowAddModal(false);
      setAddError("");
    } catch (error) {
      setAddError(error.message);
    }
  };

  const handleRemoveLeftPlayer = (playerId) => {
    if (window.confirm("Permanently remove this player? Their progress this game will be lost.")) {
      // We don't have a direct remove function, so we'll use the existing logic
      // The player is already marked as hasLeft, we just remove from leftPlayers
      // This is handled by the store
    }
  };

  return (
    <>
      {/* Manage Players Button */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        whileHover={{ y: -2 }}
        onClick={() => setShowModal(true)}
        className="btn btn-secondary btn-full btn-md"
      >
        <UserPlus size={18} className="mr-2" />
        Manage Players
      </motion.button>

      {/* Manage Players Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="modal w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Manage Players</h2>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowModal(false)}
                    className="btn btn-ghost btn-sm p-2"
                  >
                    <X size={20} />
                  </motion.button>
                </div>

                <p className="text-gray-400 text-sm mb-6 text-center">
                  Players who leave mid-game keep their total score but won't earn points this round
                </p>

                {/* Active Players */}
                {activePlayers.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-sm text-gray-400 mb-3 flex items-center gap-2">
                      <UserCheck size={14} className="text-green-400" />
                      Active Players ({activePlayers.length})
                    </h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {activePlayers.map((player) => (
                        <motion.div
                          key={player.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="card card-sm flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                              {player.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{player.name}</p>
                              <p className="text-xs text-gray-400 capitalize">{player.role}</p>
                            </div>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handlePlayerLeave(player.id)}
                            className="btn btn-danger btn-sm"
                          >
                            <UserMinus size={14} className="mr-1" />
                            Left
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Players Who Left */}
                {leftPlayersList.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-sm text-gray-400 mb-3 flex items-center gap-2">
                      <UserX size={14} className="text-orange-400" />
                      Left This Game ({leftPlayersList.length})
                    </h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {leftPlayersList.map((player) => (
                        <motion.div
                          key={player.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="card card-sm flex items-center justify-between bg-orange-500/10 border-orange-500/30"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-sm">
                              {player.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{player.name}</p>
                              <p className="text-xs text-gray-400 capitalize">Left at round {player.leftAtRound}</p>
                            </div>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handlePlayerRejoin(player.id)}
                            className="btn btn-success btn-sm"
                          >
                            <UserCheck size={14} className="mr-1" />
                            Rejoined
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Eliminated Players */}
                {eliminatedPlayers.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-sm text-gray-400 mb-3 flex items-center gap-2">
                      <AlertCircle size={14} className="text-red-400" />
                      Eliminated ({eliminatedPlayers.length})
                    </h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {eliminatedPlayers.map((player) => (
                        <motion.div
                          key={player.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="card card-sm flex items-center justify-between opacity-60"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center text-white font-bold text-sm">
                              {player.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{player.name}</p>
                              <p className="text-xs text-gray-400 capitalize">{player.role}</p>
                            </div>
                          </div>
                          <span className="text-xs text-gray-500">Eliminated</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add New Player */}
                <div className="pt-4 border-t border-gray-700">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    whileHover={{ y: -2 }}
                    onClick={() => setShowAddModal(true)}
                    className="btn btn-primary btn-full btn-md"
                  >
                    <Plus size={18} className="mr-2" />
                    Add New Player
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Player Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => { setShowAddModal(false); setAddError(""); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="modal w-full max-w-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Add New Player</h2>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => { setShowAddModal(false); setAddError(""); }}
                    className="btn btn-ghost btn-sm p-2"
                  >
                    <X size={20} />
                  </motion.button>
                </div>

                <p className="text-gray-400 text-sm mb-6 text-center">
                  New player joins as Civilian with the current civilian word
                </p>

                <input
                  type="text"
                  value={newPlayerName}
                  onChange={(e) => { setNewPlayerName(e.target.value); setAddError(""); }}
                  placeholder="Enter player name"
                  maxLength={20}
                  autoComplete="off"
                  className="input input-md mb-4"
                  autoFocus
                />

                {addError && (
                  <p className="text-red-400 text-sm mb-4 text-center">{addError}</p>
                )}

                <div className="flex gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => { setShowAddModal(false); setAddError(""); }}
                    className="btn btn-secondary btn-full btn-md flex-1"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAddPlayer}
                    className="btn btn-primary btn-full btn-md flex-1"
                  >
                    Add Player
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default MidGamePlayerManager;