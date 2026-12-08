import { useEffect, useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "motion/react";

import {
  Trophy,
  Medal,
  Play,
  LogOut,
  Shield,
  Fingerprint,
  Ghost,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Crown,
  Sparkles,
  Star,
} from "lucide-react";

import useGameStore from "../store/gameStore";

const roles = {
  civilian: {
    name: "Civilian",
    title: "Civilians Win!",
    color: "text-green-400",
    gradient: "from-green-500 to-emerald-500",
    icon: Shield,
  },

  undercover: {
    name: "Undercover",
    title: "Undercover Wins!",
    color: "text-red-400",
    gradient: "from-red-500 to-rose-500",
    icon: Fingerprint,
  },

  mrWhite: {
    name: "Mr. White",
    title: "Mr. White Wins!",
    color: "text-gray-200",
    gradient: "from-gray-400 to-gray-600",
    icon: Ghost,
  },
};

function Results() {
  const navigate = useNavigate();

  const {
    winner,
    winningPlayerId,
    assignedPlayers,
    words,
    currentRound,
    gameStatus,

    scores,
    gameNumber,
    completedGames,
    lastGameScores,

    nextGame,
    resetGame,
  } = useGameStore();

  const [showRoles, setShowRoles] = useState(false);
  const [showEndSession, setShowEndSession] =
    useState(false);

  useEffect(() => {
    if (gameStatus === "finished" && winner) {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        disableForReducedMotion: true,
        colors: ['#a855f7', '#ec4899', '#22d3ee', '#f472b6'],
      });
    }
  }, [winner, gameStatus]);

  if (
    gameStatus !== "finished" ||
    !winner ||
    !words
  ) {
    return <Navigate to="/" replace />;
  }

  const winningRole = roles[winner];
  const WinnerIcon = winningRole.icon;

  const winningPlayers = assignedPlayers.filter(
    (player) =>
      winningPlayerId !== null
        ? player.id === winningPlayerId
        : player.role === winner
  );

  // Create the leaderboard
  const leaderboard = assignedPlayers
    .map((player) => {
      const key = player.name.trim().toLowerCase();

      const earnedPoints =
        lastGameScores.find(
          (item) => item.id === player.id
        )?.points || 0;

      return {
        ...player,
        totalPoints: scores[key] || 0,
        earnedPoints,
      };
    })
    .sort(
      (a, b) => b.totalPoints - a.totalPoints
    );

  const handleContinue = () => {
    try {
      nextGame();
      navigate("/reveal", { replace: true });
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEndSession = () => {
    resetGame();
    navigate("/", { replace: true });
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

          {/* Winner section */}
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
              GAME {gameNumber} COMPLETED
            </motion.p>

            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              className="w-24 h-24 mx-auto mt-4 mb-5 relative"
            >
              <div className="w-full h-full rounded-3xl bg-gradient-to-br from-yellow-500/30 to-orange-500/30 flex items-center justify-center">
                <Trophy size={50} className="text-yellow-400" />
              </div>
              <div className="absolute inset-0 rounded-3xl border-2 border-yellow-400/40 animate-pulse" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              className={`text-5xl font-black ${winningRole.color}`}
            >
              {winningRole.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-gray-400 mt-3"
            >
              Completed in {currentRound} rounds
            </motion.p>

          </motion.div>

          {/* Winning players */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            className="glass-card-strong p-5 text-center mb-8 relative overflow-hidden"
          >
            <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${winningRole.gradient})` }} opacity="0.1" />
            <div className="relative z-10">
              <WinnerIcon
                size={40}
                className={`mx-auto ${winningRole.color}`}
              />

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="font-bold mt-3"
              >
                Winning Players
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
                className="text-gray-300 mt-2"
              >
                {winningPlayers
                  .map((player) => player.name)
                  .join(", ")}
              </motion.p>
            </div>
          </motion.div>

          {/* Leaderboard heading */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="flex items-center justify-between mb-4"
          >

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <BarChart3 className="text-purple-400" />
              </div>

              <h2 className="text-xl font-bold">Leaderboard</h2>
            </div>

            <span className="text-xs text-gray-400 glass-badge">
              {completedGames} games played
            </span>

          </motion.div>

          {/* Leaderboard table header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
            className="flex items-center gap-3 px-3 mb-3 text-xs text-gray-500"
          >

            <span className="w-8">Rank</span>

            <span className="flex-1">Player</span>

            <span className="w-16 text-center">
              Earned
            </span>

            <span className="w-16 text-right">
              Total
            </span>

          </motion.div>

          {/* Leaderboard players */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4, staggerChildren: 0.06 }}
            className="space-y-3 mb-8"
          >

            {leaderboard.map((player, index) => {
              const rank =
                leaderboard.findIndex(
                  (item) =>
                    item.totalPoints === player.totalPoints
                ) + 1;

              const isWinner = winningPlayers.some(p => p.id === player.id);

              return (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex items-center gap-3 p-3 rounded-xl border ${isWinner ? 'bg-yellow-500/10 border-yellow-500/30' : rank === 1 ? 'bg-yellow-500/10 border-yellow-500/30' : 'glass-card'}`}
                >

                  {/* Rank */}
                  <div className="w-8 flex justify-center">

                    {rank <= 3 ? (
                      <motion.span
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
                      >
                        <Medal
                          size={23}
                          className={
                            rank === 1
                              ? "text-yellow-400"
                              : rank === 2
                              ? "text-gray-300"
                              : "text-orange-400"
                          }
                        />
                      </motion.span>
                    ) : (
                      <span className="text-gray-400 font-bold">
                        {rank}
                      </span>
                    )}

                  </div>

                  {/* Player avatar */}
                  <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                    {player.name
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  {/* Player name */}
                  <div className="flex-1 min-w-0">

                    <motion.p
                      className="font-semibold truncate"
                      style={{ color: isWinner ? '#fde047' : undefined }}
                    >
                      {player.name}
                      {isWinner && <Crown size={14} className="inline ml-1 text-yellow-400" />}
                    </motion.p>

                    <motion.p
                      className={`text-xs ${roles[player.role].color}`}
                    >
                      {roles[player.role].name}
                    </motion.p>

                  </div>

                  {/* Points earned */}
                  <motion.span
                    key={player.earnedPoints}
                    className={`w-16 text-center font-medium ${player.earnedPoints > 0 ? "text-green-400" : "text-gray-500"}`}
                  >
                    +{player.earnedPoints}
                  </motion.span>

                  {/* Total score */}
                  <motion.span
                    key={player.totalPoints}
                    className="w-16 text-right text-xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent"
                  >
                    {player.totalPoints}
                  </motion.span>

                </motion.div>
              );
            })}

          </motion.div>

          {/* Secret words */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="mb-8"
          >
            <h2 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Sparkles className="text-purple-400" />
              Secret Words
            </h2>

            <div className="grid grid-cols-2 gap-3">

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.4 }}
                className="glass-card p-4 text-center relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(22, 163, 74, 0.1) 100%)', borderColor: 'rgba(34, 197, 94, 0.3)' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10" />
                <div className="relative z-10">
                  <p className="text-green-400 text-xs tracking-wider uppercase">
                    Civilian Word
                  </p>

                  <h3 className="text-2xl font-black mt-2 break-words text-green-300">
                    {words.civilian}
                  </h3>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.4 }}
                className="glass-card p-4 text-center relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(220, 38, 38, 0.1) 100%)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-rose-500/10" />
                <div className="relative z-10">
                  <p className="text-red-400 text-xs tracking-wider uppercase">
                    Undercover Word
                  </p>

                  <h3 className="text-2xl font-black mt-2 break-words text-red-300">
                    {words.undercover}
                  </h3>
                </div>
              </motion.div>

            </div>
          </motion.div>

          {/* Expandable player roles */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowRoles(!showRoles)}
            className="glass-btn glass-btn-ghost glass-btn-full glass-btn-lg mb-8"
          >

            <span className="font-medium">View All Player Roles</span>

            {showRoles ? (
              <ChevronUp size={20} />
            ) : (
              <ChevronDown size={20} />
            )}

          </motion.button>

          <AnimatePresence>
            {showRoles && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-3 mb-8"
              >

                {assignedPlayers.map((player) => {
                  const RoleIcon =
                    roles[player.role].icon;

                  return (
                    <motion.div
                      key={player.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="glass-card p-4"
                    >

                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ background: `linear-gradient(135deg, ${roles[player.role].gradient})` }}
                        >
                          <RoleIcon className={roles[player.role].color} />
                        </div>

                        <div className="flex-1 min-w-0">

                          <p className="font-semibold truncate">
                            {player.name}
                          </p>

                          <p
                            className={`text-xs ${roles[player.role].color}`}
                          >
                            {roles[player.role].name}
                          </p>

                        </div>

                        <span className={`text-xs font-medium ${player.isAlive ? 'text-green-400' : 'text-red-400'}`}>
                          {player.isAlive ? "Survived" : "Eliminated"}
                        </span>

                      </div>
                    </motion.div>
                  );
                })}

              </motion.div>
            )}
          </AnimatePresence>

          {/* Continue next game */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ y: -2 }}
            onClick={handleContinue}
            className="glass-btn glass-btn-primary glass-btn-full glass-btn-lg mb-3"
          >

            <Play size={22} />

            Continue — Game {gameNumber + 1}

          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.4 }}
            className="text-center text-gray-500 text-sm"
          >
            Same friends. New words. New roles.
          </motion.p>

          {/* End session */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ y: -2 }}
            onClick={() => setShowEndSession(true)}
            className="glass-btn glass-btn-danger glass-btn-full glass-btn-lg"
          >

            <LogOut size={20} />

            End Session

          </motion.button>

        </div>

        {/* End session confirmation */}
        <AnimatePresence>
          {showEndSession && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50"
            >

              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="glass-modal w-full max-w-sm"
              >

                <div className="p-6 text-center">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                    className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-red-500/30 to-rose-500/30 flex items-center justify-center"
                  >
                    <LogOut size={32} className="text-red-400" />
                  </motion.div>

                  <h2 className="text-xl font-bold mb-3">
                    End Gaming Session?
                  </h2>

                  <p className="text-gray-400 mt-3 text-sm">
                    All current session scores will be reset.
                    Are you sure you want to end the session?
                  </p>
                </div>

                <div className="px-6 pb-6 flex flex-col gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleEndSession}
                    className="glass-btn glass-btn-danger glass-btn-full glass-btn-lg"
                  >
                    End Session
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowEndSession(false)}
                    className="glass-btn glass-btn-ghost glass-btn-full glass-btn-lg"
                  >
                    Keep Playing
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

export default Results;