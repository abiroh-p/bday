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
    { id: "reason-1", reason: "You make people feel important." },
    { id: "reason-2", reason: "You're genuinely thoughtful." },
    { id: "reason-3", reason: "You're incredibly supportive." },
    { id: "reason-4", reason: "You make life more colorful." },
    { id: "reason-5", reason: "You're wonderfully authentic." },
    { id: "reason-6", reason: "You're stronger than you think." },
    { id: "reason-7", reason: "You listen with your whole heart." },
    { id: "reason-8", reason: "You remember the little things." },
    { id: "reason-9", reason: "You always know how to make people laugh." },
    { id: "reason-10", reason: "You care more than you let on." },
    { id: "reason-11", reason: "Your smile can brighten anyone's day." },
    { id: "reason-12", reason: "To be continuee...in your next birthday laaa..." },
  ],

  chatMessages: [
    { id: "chat-1", sender: "you", type: "text", text: "You rememeber that prank you did", timestamp: "11:41 PM" },
    { id: "chat-2", sender: "you", type: "text", text: "That edited video, crazyyy..", timestamp: "11:42 PM", reaction: "haha" },
    { id: "chat-3", sender: "you", type: "voice", voiceDurationSeconds: 8, timestamp: "11:43 PM" },
    { id: "chat-4", sender: "you", type: "text", text: "I was like, when did i do it...", timestamp: "11:44 PM" },
  ],

  wishes: [
    { id: "wish-1", shapeId: "star-shape-1", wishText: "I hope every dream you've been quietly holding onto finds its way to reality." },
    { id: "wish-2", shapeId: "star-shape-2", wishText: "May you always find people who appreciate your kindness as much as I do." },
    { id: "wish-3", shapeId: "star-shape-3", wishText: "I hope happiness keeps finding you, even on the days you're not looking for it." },
    { id: "wish-4", shapeId: "star-shape-4", wishText: "No matter where life takes us, I hope we always find reasons to laugh, catch up, and create new memories together." },
    { id: "wish-5", shapeId: "star-shape-5", wishText: "May your quiet hopes keep finding the right moment." },
    { id: "wish-6", shapeId: "star-shape-6", wishText: "May laughter keep showing up exactly when you need it." },
    { id: "wish-7", shapeId: "star-shape-7", wishText: "I hope your courage grows gentler and stronger at the same time." },
    { id: "wish-8", shapeId: "star-shape-8", wishText: "May you always have a place where you can be fully yourself." },
    { id: "wish-9", shapeId: "star-shape-9", wishText: "I hope the good days linger longer and the hard days pass softer." },
    { id: "wish-10", shapeId: "star-shape-10", wishText: "May every new season bring you a reason to look up." },
    { id: "wish-11", shapeId: "star-shape-11", wishText: "I hope the people around you return your care with the same warmth." },
    { id: "wish-12", shapeId: "star-shape-12", wishText: "May your heart stay open without ever feeling heavy." },
    { id: "wish-13", shapeId: "star-shape-13", wishText: "I hope the little wins keep stacking into something beautiful." },
    { id: "wish-14", shapeId: "star-shape-14", wishText: "May your favorite songs, places, and people keep finding you." },
    { id: "wish-15", shapeId: "star-shape-15", wishText: "I hope your rest is real and your joy is loud." },
    { id: "wish-16", shapeId: "star-shape-16", wishText: "May you trust the timing of your own life a little more each year." },
    { id: "wish-17", shapeId: "star-shape-17", wishText: "I hope you keep discovering new strengths in yourself." },
    { id: "wish-18", shapeId: "star-shape-18", wishText: "May your kind heart never run out of room." },
    { id: "wish-19", shapeId: "star-shape-19", wishText: "I hope the future surprises you in the sweetest ways." },
    { id: "wish-20", shapeId: "star-shape-20", wishText: "May your days feel lighter, brighter, and more like home." },
    { id: "wish-21", shapeId: "star-shape-21", wishText: "I hope every mile ahead carries a little more magic." },
    { id: "wish-22", shapeId: "star-shape-22", wishText: "May you always remember how deeply you are valued." },
    { id: "wish-23", shapeId: "star-shape-23", wishText: "I hope the stars feel a little closer whenever you need them." },
    { id: "wish-24", shapeId: "star-shape-24", wishText: "May this year give you reasons to smile when no one is looking." },
    { id: "wish-25", shapeId: "star-shape-25", wishText: "I hope your next chapter feels like a wish coming true." },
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
