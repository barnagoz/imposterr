import { nanoid } from "nanoid";
import type { GameConfig, PlayerAssignment, RoundState } from "@/types/game";
import { validateGameConfig } from "@/lib/validation";

export type RandomFn = () => number;

export function pickRandomItem<T>(items: T[], random: RandomFn = Math.random): T {
  if (items.length === 0) {
    throw new Error("Cannot pick from empty list");
  }

  const index = Math.floor(random() * items.length);
  return items[index];
}

export function pickRandomIndexes(
  length: number,
  count: number,
  random: RandomFn = Math.random,
): number[] {
  if (count > length) {
    throw new Error("Count cannot exceed list length");
  }

  const pool = Array.from({ length }, (_, index) => index);

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, count);
}

export function createAssignments(
  config: GameConfig,
  random: RandomFn = Math.random,
): PlayerAssignment[] {
  const imposterIndexes = new Set(
    pickRandomIndexes(config.players.length, config.imposterCount, random),
  );

  return config.players.map((player, index) => ({
    playerId: player.id,
    playerName: player.name,
    isImposter: imposterIndexes.has(index),
  }));
}

export function shuffleItems<T>(items: T[], random: RandomFn = Math.random): T[] {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export function generateRound(
  config: GameConfig,
  words: string[],
  random: RandomFn = Math.random,
): RoundState {
  const validatedConfig = validateGameConfig(config);
  const normalizedWords = words.map((word) => word.trim()).filter(Boolean);

  if (normalizedWords.length === 0) {
    throw new Error("Selected word set has no valid words");
  }

  const secretWord = pickRandomItem(normalizedWords, random);

  return {
    id: `round_${nanoid(10)}`,
    config: validatedConfig,
    secretWord,
    assignments: shuffleItems(createAssignments(validatedConfig, random), random),
    currentRevealIndex: 0,
    isComplete: false,
    createdAt: new Date().toISOString(),
  };
}



