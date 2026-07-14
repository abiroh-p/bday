// types/content.ts
// Shared TypeScript types for lib/content.ts
// Keeping these separate from the data itself makes it easy to validate
// content edits (a non-dev editing content.ts gets autocomplete + type errors).

export interface MemoryBalloon {
  id: string;
  image: string; // path under /public/images/memories/
  caption: string;
  /** Optional effect triggered when this balloon is popped */
  effect?: "confetti" | "stars" | "sound" | "none";
  /** Optional sound file path under /public/audio/ */
  soundSrc?: string;
}

export interface TimelineMilestone {
  id: string;
  title: string;
  description: string;
  image: string; // path under /public/images/timeline/
  date?: string; // optional display date, e.g. "March 2021"
}

export interface WallPhoto {
  id: string;
  image: string; // path under /public/images/wall/
  caption: string;
  /** Manual rotation override in degrees; if omitted, a random value is used */
  rotation?: number;
}

export interface ReasonCard {
  id: string;
  reason: string;
}

export type ChatMessageType = "text" | "voice" | "image";

export interface ChatMessage {
  id: string;
  sender: "you" | "them";
  type: ChatMessageType;
  text?: string; // required if type === "text"
  image?: string; // required if type === "image", path under /public/images/chat/
  voiceDurationSeconds?: number; // required if type === "voice"
  reaction?: string; // emoji, e.g. "😂"
  timestamp: string; // display string, e.g. "11:42 PM"
}

export interface ConstellationWish {
  id: string;
  /** Name/id used to look up or draw the constellation shape */
  shapeId: string;
  wishText: string;
}

export interface CakeContent {
  blowMessages: string[];
}

export interface LockPuzzle {
  question: string;
  answer: string;
  rewardMessage: string;
}

export interface FinalLetter {
  body: string; // supports \n for paragraph breaks
  signature: string;
}

export interface SiteContent {
  recipientName: string;
  relationship: string; // e.g. "best friend", "sister"
  birthdayDate: string; // display string, e.g. "July 13"
  introLines: string[]; // typewriter lines shown before the title reveal

  memories: MemoryBalloon[];
  timeline: TimelineMilestone[];
  wallPhotos: WallPhoto[];
  reasons: ReasonCard[];
  chatMessages: ChatMessage[];
  wishes: ConstellationWish[];
  lockPuzzle: LockPuzzle;
  cake: CakeContent;
  letter: FinalLetter;

  finale: {
    line1: string; // e.g. "Happy Birthday, {Name}"
    line2: string; // e.g. "Thank you for being the most amazing {relationship}."
  };
}
