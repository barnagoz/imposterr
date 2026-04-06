import { z } from "zod";
import { normalizePlayerName, normalizeWords } from "@/lib/words";
import type { GameConfig, LastSetup, PersistedAppState, Player, WordSet } from "@/types/game";

const timestampSchema = z.iso.datetime();

export const playerSchema = z
  .object({
    id: z.string().min(1),
    name: z.string().transform(normalizePlayerName),
  })
  .refine((player) => player.name.length > 0, {
    message: "Player name is required",
    path: ["name"],
  });

export const playersSchema = z
  .array(playerSchema)
  .min(3, "At least 3 players are required")
  .superRefine((players, ctx) => {
    const seen = new Set<string>();

    players.forEach((player, index) => {
      const key = player.name.toLowerCase();
      if (seen.has(key)) {
        ctx.addIssue({
          code: "custom",
          path: [index, "name"],
          message: "Player names must be unique",
        });
      }
      seen.add(key);
    });
  });

export const wordSetInputSchema = z.object({
  name: z.string().trim().min(1, "Set name is required"),
  wordsInput: z.string().min(1, "Add words"),
});

export const wordSetSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1, "Set name is required"),
  words: z
    .array(z.string().trim().min(1))
    .transform((words) => normalizeWords(words))
    .refine((words) => words.length >= 3, "At least 3 unique words are required"),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});

export const gameConfigSchema = z
  .object({
    players: playersSchema,
    imposterCount: z.number().int().min(1, "At least 1 imposter is required"),
    wordSetId: z.string().min(1, "Select a word set"),
  })
  .superRefine((config, ctx) => {
    if (config.imposterCount >= config.players.length) {
      ctx.addIssue({
        code: "custom",
        path: ["imposterCount"],
        message: "Imposters must be fewer than players",
      });
    }
  });

export const roundSchema = z.object({
  id: z.string().min(1),
  config: gameConfigSchema,
  secretWord: z.string().trim().min(1),
  assignments: z.array(
    z.object({
      playerId: z.string().min(1),
      playerName: z.string().trim().min(1),
      isImposter: z.boolean(),
    }),
  ),
  currentRevealIndex: z.number().int().min(0),
  isComplete: z.boolean(),
  createdAt: timestampSchema,
});

export const lastSetupSchema = z.object({
  players: z.array(z.string().transform(normalizePlayerName)),
  imposterCount: z.number().int().min(1),
  wordSetId: z.string().min(1),
});

export const persistedAppStateSchema = z.object({
  wordSets: z.array(wordSetSchema),
  lastSetup: lastSetupSchema.nullable(),
  activeRound: roundSchema.nullable(),
});

export function parseWordSetFromInput(input: {
  id: string;
  name: string;
  wordsInput: string;
  createdAt?: string;
}): WordSet {
  const parsed = wordSetInputSchema.parse(input);
  const now = new Date().toISOString();

  return wordSetSchema.parse({
    id: input.id,
    name: parsed.name,
    words: normalizeWords(parsed.wordsInput),
    createdAt: input.createdAt ?? now,
    updatedAt: now,
  });
}

export function parsePlayersFromNames(names: string[]): Player[] {
  return playersSchema.parse(
    names.map((name, index) => ({
      id: `player-${index + 1}`,
      name,
    })),
  );
}

export function validateGameConfig(config: GameConfig): GameConfig {
  return gameConfigSchema.parse(config);
}

export function parsePersistedState(value: unknown): PersistedAppState {
  return persistedAppStateSchema.parse(value);
}

export function parseLastSetup(value: unknown): LastSetup {
  return lastSetupSchema.parse(value);
}



