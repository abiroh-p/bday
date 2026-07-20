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

export type QuizQuestion = {
  emoji: string;
  options: string[];
  answerIndex: number;
};

export type RewardOption = {
  id: string;
  label: string;
};

export type RewardChoice = {
  questions: QuizQuestion[];
  // Exactly 3 options. The 3rd is the "real" one — whichever she taps,
  // the scene resolves to this same outcome, just with a different message.
  options: RewardOption[];
  // A funny photo shown alongside the reveal message.
  photo: string;
  // Shown when she taps the 3rd option directly.
  directChoiceMessage: string;
  // Shown when she taps the 1st or 2nd option, right after it redirects
  // to the same outcome as the 3rd.
  redirectMessage: string;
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
  rewardChoice: RewardChoice;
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
