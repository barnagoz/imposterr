"use client";

import { nanoid } from "nanoid";
import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";
import { defaultLastSetup, defaultWordSet } from "@/lib/defaults";
import { generateRound } from "@/lib/game";
import { STORAGE_KEY, safeRemoveLocalStorage } from "@/lib/storage";
import { normalizePlayerName } from "@/lib/words";
import {
  parseLastSetup,
  parsePersistedState,
  parsePlayersFromNames,
  parseWordSetFromInput,
} from "@/lib/validation";
import type { LastSetup, PersistedAppState, WordSet } from "@/types/game";

type CreateOrUpdateWordSetInput = {
  name: string;
  wordsInput: string;
};

type StartRoundResult =
  | { ok: true }
  | {
      ok: false;
      error: string;
    };

type ImposterState = PersistedAppState & {
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  createWordSet: (input: CreateOrUpdateWordSetInput) => StartRoundResult;
  updateWordSet: (id: string, input: CreateOrUpdateWordSetInput) => StartRoundResult;
  deleteWordSet: (id: string) => void;
  duplicateWordSet: (id: string) => StartRoundResult;
  saveLastSetup: (setup: LastSetup) => StartRoundResult;
  startRoundFromSetup: (setup: LastSetup) => StartRoundResult;
  advanceReveal: () => void;
  clearRound: () => void;
  startNewRoundWithSameSettings: () => StartRoundResult;
  resetBrokenState: () => void;
};

const safeStorage: StateStorage = {
  getItem: (key) => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage write failures.
    }
  },
  removeItem: (key) => {
    safeRemoveLocalStorage(key);
  },
};

function getInitialPersistedState(): PersistedAppState {
  return {
    wordSets: [defaultWordSet],
    lastSetup: defaultLastSetup,
    activeRound: null,
  };
}

function ensureWordSets(wordSets: WordSet[]): WordSet[] {
  return wordSets.length > 0 ? wordSets : [defaultWordSet];
}

function setupToRound(setup: LastSetup, wordSets: WordSet[]): StartRoundResult & { round?: PersistedAppState["activeRound"]; normalizedSetup?: LastSetup } {
  try {
    const parsedSetup = parseLastSetup({
      ...setup,
      players: setup.players.map(normalizePlayerName),
    });

    const players = parsePlayersFromNames(parsedSetup.players).map((player) => ({
      ...player,
      id: `p_${nanoid(8)}`,
    }));

    const selectedWordSet = wordSets.find((set) => set.id === parsedSetup.wordSetId);

    if (!selectedWordSet) {
      return { ok: false, error: "Please choose a valid word set." };
    }

    const round = generateRound(
      {
        players,
        imposterCount: parsedSetup.imposterCount,
        wordSetId: selectedWordSet.id,
      },
      selectedWordSet.words,
    );

    return {
      ok: true,
      round,
      normalizedSetup: {
        players: players.map((player) => player.name),
        imposterCount: parsedSetup.imposterCount,
        wordSetId: selectedWordSet.id,
      },
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Setup is invalid";
    return { ok: false, error: message };
  }
}

export const useImposterStore = create<ImposterState>()(
  persist(
    (set, get) => ({
      ...getInitialPersistedState(),
      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
      createWordSet: (input) => {
        try {
          const wordSet = parseWordSetFromInput({
            id: `set_${nanoid(8)}`,
            name: input.name,
            wordsInput: input.wordsInput,
          });

          set((state) => ({
            wordSets: [wordSet, ...state.wordSets],
          }));

          return { ok: true };
        } catch (error) {
          const message = error instanceof Error ? error.message : "Invalid word set";
          return { ok: false, error: message };
        }
      },
      updateWordSet: (id, input) => {
        const current = get().wordSets.find((set) => set.id === id);
        if (!current) {
          return { ok: false, error: "Word set not found" };
        }

        try {
          const updated = parseWordSetFromInput({
            id,
            name: input.name,
            wordsInput: input.wordsInput,
            createdAt: current.createdAt,
          });

          set((state) => ({
            wordSets: state.wordSets.map((set) => (set.id === id ? updated : set)),
          }));

          return { ok: true };
        } catch (error) {
          const message = error instanceof Error ? error.message : "Invalid word set";
          return { ok: false, error: message };
        }
      },
      deleteWordSet: (id) => {
        set((state) => {
          const lastSetup = state.lastSetup;
          const remaining = ensureWordSets(state.wordSets.filter((set) => set.id !== id));
          const selectedWordSetExists = lastSetup
            ? remaining.some((set) => set.id === lastSetup.wordSetId)
            : false;

          return {
            wordSets: remaining,
            lastSetup: lastSetup
              ? {
                  ...lastSetup,
                  wordSetId: selectedWordSetExists
                    ? lastSetup.wordSetId
                    : remaining[0].id,
                }
              : null,
          };
        });
      },
      duplicateWordSet: (id) => {
        const source = get().wordSets.find((set) => set.id === id);
        if (!source) {
          return { ok: false, error: "Word set not found" };
        }

        const copy = {
          ...source,
          id: `set_${nanoid(8)}`,
          name: `${source.name} (Copy)`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          wordSets: [copy, ...state.wordSets],
        }));

        return { ok: true };
      },
      saveLastSetup: (setup) => {
        try {
          const parsed = parseLastSetup({
            ...setup,
            players: setup.players.map(normalizePlayerName),
          });

          set({ lastSetup: parsed });
          return { ok: true };
        } catch (error) {
          const message = error instanceof Error ? error.message : "Setup is invalid";
          return { ok: false, error: message };
        }
      },
      startRoundFromSetup: (setup) => {
        const result = setupToRound(setup, get().wordSets);
        if (!result.ok || !result.round || !result.normalizedSetup) {
          return result;
        }

        set({
          lastSetup: result.normalizedSetup,
          activeRound: result.round,
        });

        return { ok: true };
      },
      advanceReveal: () => {
        set((state) => {
          if (!state.activeRound) {
            return state;
          }

          const nextIndex = state.activeRound.currentRevealIndex + 1;
          const isComplete = nextIndex >= state.activeRound.assignments.length;

          return {
            activeRound: {
              ...state.activeRound,
              currentRevealIndex: isComplete ? state.activeRound.assignments.length : nextIndex,
              isComplete,
            },
          };
        });
      },
      clearRound: () => {
        set({ activeRound: null });
      },
      startNewRoundWithSameSettings: () => {
        const state = get();
        const fallbackSetup = state.lastSetup;

        if (!fallbackSetup) {
          return { ok: false, error: "No previous setup found." };
        }

        return get().startRoundFromSetup(fallbackSetup);
      },
      resetBrokenState: () => {
        safeRemoveLocalStorage(STORAGE_KEY);
        set({
          ...getInitialPersistedState(),
        });
      },
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => safeStorage),
      partialize: (state) => ({
        wordSets: state.wordSets,
        lastSetup: state.lastSetup,
        activeRound: state.activeRound,
      }),
      merge: (persistedState, currentState) => {
        try {
          const parsed = parsePersistedState(
            typeof persistedState === "object" && persistedState !== null
              ? persistedState
              : {},
          );

          return {
            ...currentState,
            ...parsed,
            wordSets: ensureWordSets(parsed.wordSets),
          };
        } catch {
          return {
            ...currentState,
            ...getInitialPersistedState(),
          };
        }
      },
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.setHasHydrated(true);
        }
      },
    },
  ),
);






