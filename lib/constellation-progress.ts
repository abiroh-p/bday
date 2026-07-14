"use client";

import { useSyncExternalStore } from "react";
import { siteContent } from "@/lib/content";

type ConstellationProgressSnapshot = {
  openedWishCount: number;
  totalWishes: number;
  finaleReady: boolean;
  lastOpenedWishIndex: number | null;
};

const totalWishes = siteContent.wishes.length;
const initialOpenedWishCount = totalWishes > 0 ? 1 : 0;

let snapshot: ConstellationProgressSnapshot = {
  openedWishCount: initialOpenedWishCount,
  totalWishes,
  finaleReady: initialOpenedWishCount >= totalWishes && totalWishes > 0,
  lastOpenedWishIndex: totalWishes > 0 ? 0 : null,
};

const openedWishIds = new Set<string>(totalWishes > 0 ? [siteContent.wishes[0].id] : []);
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function setSnapshot(nextSnapshot: ConstellationProgressSnapshot) {
  snapshot = nextSnapshot;
  emit();
}

export function subscribeConstellationProgress(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getConstellationProgressSnapshot() {
  return snapshot;
}

export function useConstellationProgress() {
  return useSyncExternalStore(
    subscribeConstellationProgress,
    getConstellationProgressSnapshot,
    getConstellationProgressSnapshot,
  );
}

export function openWish(wishId: string) {
  if (!wishId || openedWishIds.has(wishId)) {
    return false;
  }

  openedWishIds.add(wishId);

  const nextOpenedWishCount = Math.min(totalWishes, snapshot.openedWishCount + 1);
  setSnapshot({
    openedWishCount: nextOpenedWishCount,
    totalWishes,
    finaleReady: nextOpenedWishCount >= totalWishes && totalWishes > 0,
    lastOpenedWishIndex: nextOpenedWishCount - 1,
  });

  return true;
}