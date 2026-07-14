import type { SiteContent } from "@/types/content";

export const siteContent: SiteContent = {
  recipientName: "Natasha",
  relationship: "Friend",
  birthdayDate: "29th July",

  introLines: [
    "Hey...",
    "There is someone really special...",
    "And today...",
    "is her birthday.",
  ],

  memories: [
    {
      id: "memory-1",
      image: "/images/memories/placeholder-1.svg",
      caption: "REPLACE_ME - what happened in this photo?",
      effect: "confetti",
      soundSrc: "/audio/balloon-pop.mp3",
    },
    {
      id: "memory-2",
      image: "/images/memories/placeholder-2.svg",
      caption: "REPLACE_ME",
      effect: "stars",
      soundSrc: "/audio/balloon-pop.mp3",
    },
    {
      id: "memory-3",
      image: "/images/memories/placeholder-3.svg",
      caption: "REPLACE_ME",
      effect: "sound",
      soundSrc: "/audio/balloon-pop.mp3",
    },
  ],

  timeline: [
    {
      id: "milestone-1",
      title: "We met",
      description: "REPLACE_ME",
      image: "/images/timeline/placeholder-1.svg",
      date: "REPLACE_ME",
    },
    {
      id: "milestone-2",
      title: "First selfie",
      description: "REPLACE_ME",
      image: "/images/timeline/placeholder-2.svg",
      date: "REPLACE_ME",
    },
    {
      id: "milestone-3",
      title: "Late-night conversations",
      description: "REPLACE_ME",
      image: "/images/timeline/placeholder-3.svg",
      date: "REPLACE_ME",
    },
    {
      id: "milestone-4",
      title: "Crazy adventures",
      description: "REPLACE_ME",
      image: "/images/timeline/placeholder-4.svg",
      date: "REPLACE_ME",
    },
    {
      id: "milestone-5",
      title: "Countless laughs",
      description: "REPLACE_ME",
      image: "/images/timeline/placeholder-5.svg",
      date: "REPLACE_ME",
    },
    {
      id: "milestone-6",
      title: "Today",
      description: "REPLACE_ME",
      image: "/images/timeline/placeholder-6.svg",
      date: "REPLACE_ME",
    },
  ],

  wallPhotos: [
    { id: "wall-1", image: "/images/wall/placeholder-1.svg", caption: "REPLACE_ME", rotation: -4 },
    { id: "wall-2", image: "/images/wall/placeholder-2.svg", caption: "REPLACE_ME", rotation: 3 },
    { id: "wall-3", image: "/images/wall/placeholder-3.svg", caption: "REPLACE_ME", rotation: -2 },
    { id: "wall-4", image: "/images/wall/placeholder-4.svg", caption: "REPLACE_ME", rotation: 4 },
    { id: "wall-5", image: "/images/wall/placeholder-5.svg", caption: "REPLACE_ME", rotation: -5 },
    { id: "wall-6", image: "/images/wall/placeholder-6.svg", caption: "REPLACE_ME", rotation: 2 },
  ],

  reasons: [
    { id: "reason-1", reason: "REPLACE_ME" },
    { id: "reason-2", reason: "REPLACE_ME" },
    { id: "reason-3", reason: "REPLACE_ME" },
    { id: "reason-4", reason: "REPLACE_ME" },
    { id: "reason-5", reason: "REPLACE_ME" },
    { id: "reason-6", reason: "REPLACE_ME" },
    { id: "reason-7", reason: "REPLACE_ME" },
    { id: "reason-8", reason: "REPLACE_ME" },
    { id: "reason-9", reason: "REPLACE_ME" },
    { id: "reason-10", reason: "REPLACE_ME" },
    { id: "reason-11", reason: "REPLACE_ME" },
    { id: "reason-12", reason: "REPLACE_ME" },
  ],

  chatMessages: [
    { id: "chat-1", sender: "you", type: "text", text: "REPLACE_ME", timestamp: "11:41 PM" },
    { id: "chat-2", sender: "them", type: "text", text: "REPLACE_ME", timestamp: "11:42 PM", reaction: "haha" },
    { id: "chat-3", sender: "you", type: "voice", voiceDurationSeconds: 8, timestamp: "11:43 PM" },
    { id: "chat-4", sender: "them", type: "text", text: "REPLACE_ME", timestamp: "11:44 PM" },
  ],

  wishes: [
    { id: "wish-1", shapeId: "star-shape-1", wishText: "REPLACE_ME" },
    { id: "wish-2", shapeId: "star-shape-2", wishText: "REPLACE_ME" },
    { id: "wish-3", shapeId: "star-shape-3", wishText: "REPLACE_ME" },
    { id: "wish-4", shapeId: "star-shape-4", wishText: "REPLACE_ME" },
  ],

  lockPuzzle: {
    question: "2 + 2 = ?",
    answer: "4",
    rewardMessage: "Gyaaani cha haii mero saathi ta purrrraiiiiii .",
  },

  cake: {
    blowMessages: [
      "Come on... put some power into it!",
      "Almost — one more big breath!",
      "There it is. That smile is everything.",
    ],
  },

  letter: {
    body: "REPLACE_ME\n\nREPLACE_ME (use \\n\\n for a new paragraph)\n\nREPLACE_ME",
    signature: "REPLACE_ME",
  },

  finale: {
    line1: "Happy Birthday, {name}",
    line2: "Thank you for being the most amazing {relationship}.",
  },
};

export function resolveFinaleLine(line: string): string {
  return line
    .replace(/{name}/gi, siteContent.recipientName)
    .replace(/{relationship}/gi, siteContent.relationship);
}
