import { useNavigate, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

import {
  ArrowLeft,
  Users,
  Shield,
  Fingerprint,
  Ghost,
  Plus,
  Minus,
  Play,
  Globe,
  MapPin,
  Shuffle,
  CheckCircle,
  ChevronRight,
} from "lucide-react";

import useGameStore from "../store/gameStore";

function GameConfig() {
  const navigate = useNavigate();
  const selectedLibrary = useGameStore(
  (state) => state.selectedLibrary
);

const setSelectedLibrary = useGameStore(
  (state) => state.setSelectedLibrary
);

const wordLibraries = [
  {
    id: "general",
    name: "General",
    description: "Everyday English words",
    icon: Globe,
  },
  {
    id: "maharashtra",
    name: "Maharashtra Special",
    description: "Satara, Marathi culture and local words",
    icon: MapPin,
  },
  {
    id: "mixed",
    name: "Mixed Library",
    description: "General and Maharashtra words combined",
    icon: Shuffle,
  },
];

  const {
    players,
    undercoverCount,
    mrWhiteCount,
    setUndercoverCount,
    setMrWhiteCount,
    startGame,
  } = useGameStore();

  const totalPlayers = players.length;

  const civilianCount =
    totalPlayers - undercoverCount - mrWhiteCount;

  const maxSpecialRoles = Math.floor(
    (totalPlayers - 1) / 2
  );

  const canAddRole =
    undercoverCount + mrWhiteCount < maxSpecialRoles;

  const isValid =
    totalPlayers >= 3 &&
    undercoverCount >= 1 &&
    mrWhiteCount >= 0 &&
    civilianCount > undercoverCount + mrWhiteCount;

  if (totalPlayers < 3) {
    return <Navigate to="/players" replace />;
  }

  const handleStartGame = () => {
    if (!isValid) return;

    try {
      startGame();
      navigate("/reveal", { replace: true });
    } catch (error) {
      alert(error.message);
    }
  };

  const RoleConfig = ({
    label,
    description,
    count,
    color,
    icon: Icon,
    onDecrease,
    onIncrease,
    canDecrease,
    canIncrease
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-5"
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center`} style={{ background: `${color}15` }}>
          <Icon className={color} />
        </div>

        <div className="flex-1">
          <h3 className="font-bold text-lg" style={{ color }}>
            {label}
          </h3>

          <p className="text-xs text-gray-400 mt-1">
            {description}
          </p>
        </div>

      </div>

      <div className="flex items-center justify-between mt-5">

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onDecrease}
          disabled={!canDecrease}
          className="glass-btn-ghost glass-btn-sm p-2 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Minus size={20} />
        </motion.button>

        <motion.span
          key={count}
          className="text-3xl font-black tabular-nums"
          style={{ color }}
        >
          {count}
        </motion.span>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onIncrease}
          disabled={!canIncrease}
          className="glass-btn-ghost glass-btn-sm p-2 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Plus size={20} />
        </motion.button>

      </div>
    </motion.div>
  );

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

          {/* Back button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/players")}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 cursor-pointer glass-btn-ghost glass-btn-sm"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back</span>
          </motion.button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-3xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
            >
              Game Configuration
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="text-gray-400 mt-2"
            >
              Configure the roles before starting the game.
            </motion.p>
          </motion.div>

          {/* Total players */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="glass-card p-5 mb-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <Users className="text-purple-400" />
                </div>
                <span className="font-semibold text-lg">Total Players</span>
              </div>

              <motion.span
                key={totalPlayers}
                className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
              >
                {totalPlayers}
              </motion.span>
            </div>
          </motion.div>

          {/* Role configuration */}
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            className="text-lg font-semibold mb-4"
          >
            Configure Roles
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4, staggerChildren: 0.08 }}
            className="space-y-4 mb-6"
          >

            {/* Civilians */}
            <RoleConfig
              label="Civilians"
              description="Receive the same secret word"
              count={civilianCount}
              color="text-green-400"
              icon={Shield}
              onDecrease={() => {}}
              onIncrease={() => {}}
              canDecrease={false}
              canIncrease={false}
            />

            {/* Undercover */}
            <RoleConfig
              label="Undercover"
              description="Receive a different secret word"
              count={undercoverCount}
              color="text-red-400"
              icon={Fingerprint}
              onDecrease={() => setUndercoverCount(undercoverCount - 1)}
              onIncrease={() => setUndercoverCount(undercoverCount + 1)}
              canDecrease={undercoverCount > 1}
              canIncrease={canAddRole}
            />

            {/* Mr. White */}
            <RoleConfig
              label="Mr. White"
              description="Receives no secret word"
              count={mrWhiteCount}
              color="text-gray-300"
              icon={Ghost}
              onDecrease={() => setMrWhiteCount(mrWhiteCount - 1)}
              onIncrease={() => setMrWhiteCount(mrWhiteCount + 1)}
              canDecrease={mrWhiteCount > 0}
              canIncrease={canAddRole}
            />

          </motion.div>

          {/* Validation */}
          <AnimatePresence mode="wait">
            {!isValid && (
              <motion.div
                key="validation"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-badge glass-badge-danger text-sm w-full text-center py-3 mb-6"
              >
                Civilians must outnumber Undercover and Mr. White combined. Please adjust the role counts.
              </motion.div>
            )}
          </AnimatePresence>

          {/* Players list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <h2 className="text-lg font-semibold mb-4">Players</h2>

            <div className="grid grid-cols-2 gap-3">
              {players.map((player, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass-card p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                      {player.charAt(0).toUpperCase()}
                    </div>

                    <span className="truncate font-medium">{player}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Word Library Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.4 }}
            className="mt-8"
          >
            <h2 className="text-lg font-semibold mb-4">Select Word Library</h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.08 }}
              className="space-y-3"
            >
              {wordLibraries.map((library) => {
                const Icon = library.icon;

                const isSelected =
                  selectedLibrary === library.id;

                return (
                  <motion.button
                    key={library.id}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    whileHover={{ y: -2 }}
                    onClick={() =>
                      setSelectedLibrary(library.id)
                    }
                    className={`glass-card p-4 flex items-center gap-4 text-left ${isSelected ? 'border-purple-500/50' : ''}`}
                  >

                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center"
                      style={{ background: isSelected ? 'rgba(168, 85, 247, 0.2)' : 'rgba(168, 85, 247, 0.1)' }}
                    >

                      <Icon
                        size={24}
                        className="text-purple-400"
                      />

                    </motion.div>

                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{library.name}</h3>

                      <p className="text-xs text-gray-400 mt-1">
                        {library.description}
                      </p>

                    </div>

                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0, rotate: -90 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 90 }}
                          transition={{ type: "spring", stiffness: 260, damping: 20 }}
                          className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center"
                        >
                          <CheckCircle size={18} className="text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </motion.button>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.4 }}
            className="text-center text-gray-500 text-sm mt-6"
          >
            Roles and secret words will be assigned randomly.
          </motion.p>

          {/* Start Game button */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ y: -2 }}
            onClick={handleStartGame}
            disabled={!isValid}
            className="glass-btn glass-btn-primary glass-btn-full glass-btn-lg mt-8"
          >
            <Play size={22} />
            Start Game
          </motion.button>

        </div>
      </motion.div>
    </div>
  );
}

export default GameConfig;