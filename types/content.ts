export type MemoryEffect = "confetti" | "stars" | "sound";

export type Memory = {
  id: string;
  image: string;
  caption: string;
  effect: MemoryEffect;
  soundSrc?: string;
};

export type TimelineMilestone = {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
};

export type WallPhoto = {
  id: string;
  image: string;
  caption: string;
  rotation?: number;
};

export type Reason = {
  id: string;
  reason: string;
};

export type ChatMessage = {
  id: string;
  sender: "you" | "them";
  type: "text" | "voice" | "image";
  text?: string;
  image?: string;
  timestamp: string;
  reaction?: string;
  voiceDurationSeconds?: number;
};

export type Wish = {
  id: string;
  shapeId: string;
  wishText: string;
};

export type LockPuzzle = {
  question: string;
  answer: string;
  rewardMessage: string;
};

export type CakeContent = {
  blowMessages: string[];
};

export type SiteContent = {
  recipientName: string;
  relationship: string;
  birthdayDate: string;
  introLines: string[];
  memories: Memory[];
  timeline: TimelineMilestone[];
  wallPhotos: WallPhoto[];
  reasons: Reason[];
  chatMessages: ChatMessage[];
  wishes: Wish[];
  lockPuzzle: LockPuzzle;
  cake: CakeContent;
  letter: {
    body: string;
    signature: string;
  };
  finale: {
    // Shown briefly as the shooting star crosses, before the sunrise begins.
    preShootingLines: string[];
    // Shown one at a time near the horizon as the sky brightens.
    sunriseLines: string[];
    // Shown once, right where the paper airplane disappears.
    airplaneLine: string;
    // Only revealed if she taps the one star left in the morning sky.
    hiddenMessage: string;
  };
};
