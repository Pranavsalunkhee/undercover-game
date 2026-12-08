import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Bell,
  Moon,
  Sun,
  Smartphone,
  HardDrive,
  Info,
  Palette,
  Volume2,
  VolumeX,
  Shield,
  Trash2,
  RefreshCw,
} from "lucide-react";
import useGameStore from "../store/gameStore";

function Settings() {
  const navigate = useNavigate();
  const resetGame = useGameStore((state) => state.resetGame);
  const scores = useGameStore((state) => state.scores);
  const completedGames = useGameStore((state) => state.completedGames);
  const gameNumber = useGameStore((state) => state.gameNumber);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [theme, setTheme] = useState("dark");

  // Clear all data
  const handleClearData = () => {
    if (window.confirm("This will permanently delete all your game history, scores, and settings. Are you sure?")) {
      localStorage.clear();
      resetGame();
      navigate("/");
    }
  };

  // Reset current session only
  const handleResetSession = () => {
    if (window.confirm("This will reset the current game session but keep your overall statistics. Continue?")) {
      resetGame();
      navigate("/");
    }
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

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="flex items-center gap-4 mb-8"
          >
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/")}
              className="glass-btn-ghost glass-btn-sm p-2"
            >
              <ArrowLeft size={20} />
            </motion.button>

            <div className="flex-1">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
                className="text-3xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
              >
                Settings
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="text-gray-400 text-sm mt-1"
              >
                Customize your Undercover experience
              </motion.p>
            </div>
          </motion.div>

          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="glass-card p-5 mb-8"
          >
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Info className="text-purple-400" />
              Your Statistics
            </h2>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-xl bg-gradient-to-br from-purple-500/15 to-pink-500/15">
                <p className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {completedGames}
                </p>
                <p className="text-gray-400 text-xs mt-1">Games Completed</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-gradient-to-br from-yellow-500/15 to-orange-500/15">
                <p className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  {gameNumber}
                </p>
                <p className="text-gray-400 text-xs mt-1">Current Game</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-gradient-to-br from-green-500/15 to-emerald-500/15">
                <p className="text-2xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  {Object.keys(scores).length}
                </p>
                <p className="text-gray-400 text-xs mt-1">Total Players</p>
              </div>
            </div>
          </motion.div>

          {/* Preferences Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="mb-8"
          >
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Palette className="text-purple-400" />
              Preferences
            </h2>

            <div className="space-y-3">
              {/* Sound */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                    {soundEnabled ? <Volume2 size={20} className="text-purple-400" /> : <VolumeX size={20} className="text-purple-400" />}
                  </div>
                  <div>
                    <p className="font-medium">Sound Effects</p>
                    <p className="text-gray-400 text-xs">Play sounds for actions and notifications</p>
                  </div>
                </div>
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`relative w-12 h-7 rounded-full transition-colors ${soundEnabled ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gray-700'}`}
                  aria-label={soundEnabled ? "Disable sound" : "Enable sound"}
                >
                  <motion.div
                    animate={{ x: soundEnabled ? 24 : 2 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-lg"
                  />
                </button>
              </motion.div>

              {/* Haptics */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
                className="glass-card p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Smartphone size={20} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium">Haptic Feedback</p>
                    <p className="text-gray-400 text-xs">Vibrate on button presses (mobile)</p>
                  </div>
                </div>
                <button
                  onClick={() => setHapticsEnabled(!hapticsEnabled)}
                  className={`relative w-12 h-7 rounded-full transition-colors ${hapticsEnabled ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gray-700'}`}
                  aria-label={hapticsEnabled ? "Disable haptics" : "Enable haptics"}
                >
                  <motion.div
                    animate={{ x: hapticsEnabled ? 24 : 2 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-lg"
                  />
                </button>
              </motion.div>

              {/* Animations */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <RefreshCw size={20} className="text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium">Animations</p>
                    <p className="text-gray-400 text-xs">Enable smooth transitions and effects</p>
                  </div>
                </div>
                <button
                  onClick={() => setAnimationsEnabled(!animationsEnabled)}
                  className={`relative w-12 h-7 rounded-full transition-colors ${animationsEnabled ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gray-700'}`}
                  aria-label={animationsEnabled ? "Disable animations" : "Enable animations"}
                >
                  <motion.div
                    animate={{ x: animationsEnabled ? 24 : 2 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-lg"
                  />
                </button>
              </motion.div>

              {/* Theme */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="glass-card p-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
                    <Sun size={20} className="text-orange-400" />
                  </div>
                  <div>
                    <p className="font-medium">Theme</p>
                    <p className="text-gray-400 text-xs">Choose your preferred color scheme</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {["dark", "light", "system"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className={`glass-card p-3 text-center transition-all ${theme === t ? 'border-purple-500/50 bg-purple-500/10' : ''}`}
                    >
                      <span className="capitalize font-medium text-sm">{t}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Data Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="mb-8"
          >
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <HardDrive className="text-purple-400" />
              Data Management
            </h2>

            <div className="space-y-3">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleResetSession}
                className="glass-btn glass-btn-ghost glass-btn-full glass-btn-lg flex items-center gap-3 justify-start"
              >
                <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                  <RefreshCw size={20} className="text-yellow-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Reset Current Session</p>
                  <p className="text-gray-400 text-xs">Start fresh with the same players</p>
                </div>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleClearData}
                className="glass-btn glass-btn-danger glass-btn-full glass-btn-lg flex items-center gap-3 justify-start"
              >
                <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                  <Trash2 size={20} className="text-red-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Clear All Data</p>
                  <p className="text-gray-400 text-xs">Permanently delete all history and scores</p>
                </div>
              </motion.button>
            </div>
          </motion.div>

          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            className="glass-card p-5"
          >
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Shield className="text-purple-400" />
              About
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Version</span>
                <span className="text-white font-medium">1.0.0</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Built With</span>
                <span className="text-white font-medium">React + Tailwind + Zustand</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Privacy</span>
                <span className="text-white font-medium">All data stored locally</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Offline</span>
                <span className="text-white font-medium">Fully playable offline</span>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="text-center text-gray-500 text-xs mt-6"
            >
              Made with ❤️ for game nights everywhere
            </motion.p>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}

// Need to import useState
export default Settings;