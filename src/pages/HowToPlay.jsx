import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Users,
  Fingerprint,
  Ghost,
  MessageCircle,
  Crosshair,
  Trophy,
  Lightbulb,
  BookOpen,
  ChevronRight,
} from "lucide-react";

function HowToPlay() {
  const navigate = useNavigate();

  const steps = [
    {
      number: "01",
      title: "Gather Players",
      description: "Add 3-20 players by entering their names. Everyone plays on the same device.",
      icon: Users,
      color: "from-purple-500 to-pink-500",
    },
    {
      number: "02",
      title: "Configure Roles",
      description: "Set the number of Undercover agents and Mr. White. Civilians get the same word, Undercover gets a similar word, Mr. White gets nothing.",
      icon: Fingerprint,
      color: "from-red-500 to-rose-500",
    },
    {
      number: "03",
      title: "Secret Word Reveal",
      description: "Pass the phone to each player. They tap to reveal their secret word, then hide it and pass to the next person.",
      icon: Ghost,
      color: "from-gray-500 to-gray-600",
    },
    {
      number: "04",
      title: "Discussion Phase",
      description: "Players take turns describing their word without saying it. Listen carefully to spot inconsistencies!",
      icon: MessageCircle,
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: "05",
      title: "Vote to Eliminate",
      description: "Vote on who seems suspicious. The eliminated player's true role is revealed.",
      icon: Crosshair,
      color: "from-red-500 to-orange-500",
    },
    {
      number: "06",
      title: "Win Conditions",
      description: "Civilians win by eliminating all Undercover & Mr. White. Undercover wins by surviving. Mr. White wins by guessing the civilian word if caught.",
      icon: Trophy,
      color: "from-yellow-500 to-orange-500",
    },
  ];

  const tips = [
    "Civilians: Be specific but not obvious with your clues",
    "Undercover: Listen to others first, then adapt your description",
    "Mr. White: Pay attention to every detail - you only get one guess!",
    "Dead players stay silent - no ghost hints allowed!",
  ];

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
                How to Play
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="text-gray-400 text-sm mt-1"
              >
                Learn the rules and master the art of deception
              </motion.p>
            </div>
          </motion.div>

          {/* Steps */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.4, staggerChildren: 0.08 }}
            className="space-y-4 mb-8"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card p-5 group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 relative">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${step.color})` }}
                    >
                      <step.icon size={22} className="text-white" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 text-xs font-black bg-white/10 text-white/80 px-1.5 py-0.5 rounded">
                      {step.number}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg mb-1">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight size={18} className="text-purple-400" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Pro Tips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Lightbulb className="text-yellow-400" />
              Pro Tips
            </h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.06 }}
              className="space-y-3"
            >
              {tips.map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-card p-4 flex items-start gap-3"
                >
                  <div className="w-6 h-6 shrink-0 mt-0.5 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                    <Star size={12} className="text-white" />
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{tip}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Game Roles Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="mt-8"
          >
            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
              <BookOpen className="text-purple-400" />
              Role Summary
            </h2>

            <div className="grid grid-cols-3 gap-3">
              {[
                { role: "Civilian", desc: "Same word as others", color: "from-green-500 to-emerald-500", icon: Users },
                { role: "Undercover", desc: "Similar but different word", color: "from-red-500 to-rose-500", icon: Fingerprint },
                { role: "Mr. White", desc: "No word - must bluff", color: "from-gray-500 to-gray-600", icon: Ghost },
              ].map((role, index) => (
                <motion.div
                  key={role.role}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.08 }}
                  className="glass-card p-4 text-center relative overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${role.color}15 0%, transparent 100%)`, borderColor: `${role.color.replace('from-', '').replace('to-', '')}30` }}
                >
                  <div className="w-10 h-10 mx-auto mb-3 rounded-xl flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${role.color})` }}
                  >
                    <role.icon size={20} className="text-white" />
                  </div>
                  <h3 className="font-bold text-sm">{role.role}</h3>
                  <p className="text-gray-400 text-xs mt-1">{role.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}

export default HowToPlay;