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
    line1: string;
    line2: string;
  };
};
