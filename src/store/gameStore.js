import { create } from "zustand";
import { persist } from "zustand/middleware";
import {calculateScores, updateLeaderboard,} from "../engine/scoring";

import { assignRoles } from "../engine/roleAssignment";
import { selectRandomWords } from "../engine/wordSelection";
import { detectWinner } from "../engine/winnerDetection";
import { v4 as uuidv4 } from "uuid";

const initialGameState = {
  assignedPlayers: [],
  words: null,
  currentPlayerIndex: 0,
  currentRound: 1,
  startingPlayerId: null,
  speakingOrder: [],
  gameStatus: "setup",
  winner: null,
  winningPlayerId: null,
  lastEliminated: null,
  pendingMrWhiteId: null,
  eliminationHistory: [],
  leftPlayers: [],
};

// Generate speaking order (excludes players who left)
const generateSpeakingOrder = (players) => {
  const activePlayers = players.filter(
    (player) => player.isAlive && !player.hasLeft
  );

  if (activePlayers.length === 0) return [];

  const randomIndex = Math.floor(
    Math.random() * activePlayers.length
  );

  return [
    ...activePlayers.slice(randomIndex),
    ...activePlayers.slice(0, randomIndex),
  ].map((player) => player.id);
};

// Complete an elimination
const completeElimination = (state, playerId) => {
  const player = state.assignedPlayers.find(
    (player) => player.id === playerId
  );

  if (!player || !player.isAlive) return state;

  const updatedPlayers = state.assignedPlayers.map(
    (player) =>
      player.id === playerId
        ? { ...player, isAlive: false }
        : player
  );

  const winner = detectWinner(updatedPlayers);

  return {
    assignedPlayers: updatedPlayers,
    lastEliminated: {
      ...player,
      isAlive: false,
    },
    pendingMrWhiteId: null,
    eliminationHistory: [
      ...state.eliminationHistory,
      {
        id: player.id,
        name: player.name,
        role: player.role,
        round: state.currentRound,
        wasLeft: false, // Track if it was a voluntary leave
      },
    ],
    winner,
    gameStatus: "eliminationResult",
  };
};

const finishGame = (state) => {
  if (state.scoreAwarded || !state.winner) {
    return {
      gameStatus: "finished",
    };
  }

  // Calculate scores only for active players (not those who left)
  const activePlayers = state.assignedPlayers.filter(p => p.isAlive && !p.hasLeft);
  const leftPlayers = state.assignedPlayers.filter(p => p.hasLeft);

  const gameScores = calculateScores(
    activePlayers,
    state.winner,
    state.winningPlayerId
  );

  // Preserve scores for left players (they keep their total points but don't get new points)
  const leftPlayerScores = leftPlayers.map(p => ({
    id: p.id,
    name: p.name,
    points: 0, // No points for current game
    totalPoints: state.scores[p.name.trim().toLowerCase()] || 0,
    role: p.role,
  }));

  const allGameScores = [...gameScores, ...leftPlayerScores];

  const scores = updateLeaderboard(
    state.scores,
    allGameScores
  );

  return {
    gameStatus: "finished",
    scores,
    lastGameScores: allGameScores,
    completedGames: state.completedGames + 1,
    scoreAwarded: true,
  };
};

const useGameStore = create(
  persist(
    (set, get) => ({
      // Player configuration
      players: [],
      undercoverCount: 1,
      mrWhiteCount: 0,
      selectedLibrary: "general",

setSelectedLibrary: (library) =>
  set({ selectedLibrary: library }),

      // Session management
      scores: {},
      gameNumber: 1,
      completedGames: 0,
      lastGameScores: [],
      scoreAwarded: false,

      // Initial game state
      ...initialGameState,

      // Player management
      setPlayers: (players) => set({ players }),

      setUndercoverCount: (count) =>
        set({ undercoverCount: count }),

      setMrWhiteCount: (count) =>
        set({ mrWhiteCount: count }),

      // Start game
      startGame: () => {
        const {
  players,
  undercoverCount,
  mrWhiteCount,
  completedGames,
  selectedLibrary,
} = get();

const words = selectRandomWords(selectedLibrary);

        const assignedPlayers = assignRoles(
          players,
          undercoverCount,
          mrWhiteCount,
          words
        );

        // Randomize starting player for word reveal
        const randomStartIndex = Math.floor(Math.random() * assignedPlayers.length);

        set({
          ...initialGameState,
          assignedPlayers,
          words,
          currentPlayerIndex: randomStartIndex,
          gameNumber: completedGames + 1,
          scoreAwarded: false,
          lastGameScores: [],
          gameStatus: "reveal",
        });
      },

      // Secret word distribution
      nextPlayer: () => {
        const {
          currentPlayerIndex,
          assignedPlayers,
          gameStatus,
        } = get();

        if (gameStatus !== "reveal") return;

        if (
          currentPlayerIndex <
          assignedPlayers.length - 1
        ) {
          set({
            currentPlayerIndex: currentPlayerIndex + 1,
          });
        } else {
          const speakingOrder =
            generateSpeakingOrder(assignedPlayers);

          set({
            speakingOrder,
            startingPlayerId: speakingOrder[0],
            gameStatus: "discussion",
          });
        }
      },

      // Start elimination phase
      startElimination: () => {
        if (get().gameStatus !== "discussion") return;

        set({
          gameStatus: "elimination",
        });
      },

      // Eliminate selected player
      eliminatePlayer: (playerId) => {
        const state = get();

        if (state.gameStatus !== "elimination") return;

        const player = state.assignedPlayers.find(
          (player) => player.id === playerId
        );

        if (!player || !player.isAlive) return;

        // Give Mr. White a guessing opportunity
        if (player.role === "mrWhite") {
          set({
            pendingMrWhiteId: player.id,
            gameStatus: "mrWhiteGuess",
          });

          return;
        }

        set(completeElimination(state, playerId));
      },

      // Mr. White guess
      submitMrWhiteGuess: (guess) => {
        const state = get();

        if (
          state.gameStatus !== "mrWhiteGuess" ||
          state.pendingMrWhiteId === null ||
          !state.words
        ) {
          return;
        }

        const normalizedGuess = guess
          .trim()
          .toLowerCase()
          .replace(/\s+/g, " ");

        if (!normalizedGuess) return;

        const correctWord = state.words.civilian
          .trim()
          .toLowerCase()
          .replace(/\s+/g, " ");

        // Correct guess
        if (normalizedGuess === correctWord) {
          const winningState = {
            ...state,
            winner: "mrWhite",
            winningPlayerId: state.pendingMrWhiteId,
            pendingMrWhiteId: null,
          };

          set({
            winner: "mrWhite",
            winningPlayerId: state.pendingMrWhiteId,
            pendingMrWhiteId: null,
            ...finishGame(winningState),

          });

          return true;
        }

        // Incorrect guess
        set(
          completeElimination(
            state,
            state.pendingMrWhiteId
          )
        );

        return false;
      },

      // Continue after elimination
      continueAfterElimination: () => {
        const state = get();

        if (
          state.gameStatus !== "eliminationResult"
        ) {
          return;
        }

        // Finish game and award points
        if (state.winner) {
          set(finishGame(state));
          return;
        }

        // Start next discussion round
        const speakingOrder = generateSpeakingOrder(
          state.assignedPlayers
        );

        set({
          currentRound: state.currentRound + 1,
          speakingOrder,
          startingPlayerId: speakingOrder[0],
          gameStatus: "discussion",
          lastEliminated: null,
        });
      },

      // Discuss again if voting is tied
      discussAgain: () => {
        if (get().gameStatus !== "elimination") return;

        set({
          gameStatus: "discussion",
        });
      },

      // Continue playing with the same friends
      nextGame: () => {
        if (get().gameStatus !== "finished") return;

        get().startGame();
      },

      // Reset the current session
      resetGame: () =>
        set({
          ...initialGameState,
          scores: {},
          gameNumber: 1,
          completedGames: 0,
          lastGameScores: [],
          scoreAwarded: false,
        }),

      // Player leaves mid-game (marked as left, not eliminated)
      playerLeft: (playerId) => {
        const state = get();

        if (!["discussion", "elimination", "reveal", "eliminationResult", "mrWhiteGuess"].includes(state.gameStatus)) {
          return;
        }

        const player = state.assignedPlayers.find(p => p.id === playerId);
        if (!player || !player.isAlive) return;

        // Store the player's data for potential rejoin
        const leftPlayerData = {
          ...player,
          leftAtRound: state.currentRound,
          leftAtPhase: state.gameStatus,
          totalPoints: state.scores[player.name.trim().toLowerCase()] || 0,
        };

        set({
          assignedPlayers: state.assignedPlayers.map(p =>
            p.id === playerId
              ? { ...p, isAlive: false, hasLeft: true }
              : p
          ),
          leftPlayers: [...state.leftPlayers, leftPlayerData],
        });
      },

      // Player rejoins mid-game
      playerRejoined: (playerId) => {
        const state = get();

        if (!["discussion", "elimination", "reveal", "eliminationResult", "mrWhiteGuess"].includes(state.gameStatus)) {
          return;
        }

        const leftPlayer = state.leftPlayers.find(p => p.id === playerId);
        if (!leftPlayer) return;

        // Restore the player
        set({
          assignedPlayers: state.assignedPlayers.map(p =>
            p.id === playerId
              ? { ...p, isAlive: true, hasLeft: false }
              : p
          ),
          leftPlayers: state.leftPlayers.filter(p => p.id !== playerId),
        });
      },

      // Add new player mid-game
      addPlayerMidGame: (name) => {
        const state = get();

        if (!["discussion", "elimination", "reveal", "eliminationResult", "mrWhiteGuess"].includes(state.gameStatus)) {
          return;
        }

        // Check if name is unique
        const existingNames = state.assignedPlayers.map(p => p.name.trim().toLowerCase());
        if (existingNames.includes(name.trim().toLowerCase())) {
          throw new Error("Player name must be unique");
        }

        const newPlayer = {
          id: uuidv4(),
          name: name.trim(),
          role: "civilian", // New players join as civilians by default
          word: state.words?.civilian || "",
          isAlive: true,
          hasLeft: false,
        };

        set({
          assignedPlayers: [...state.assignedPlayers, newPlayer],
        });
      },
    }),

    // LocalStorage configuration
    {
      name: "undercover-game-storage",
    }
  )
);

export default useGameStore;
