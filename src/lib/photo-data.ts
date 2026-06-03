// Dummy data for previews. No backend yet.

export type FilterMode = "off" | "soft" | "hard" | "exclude";

export interface RoomUser {
  id: string;
  name: string;
  avatar: string;
  uploads: number;
  isCreator?: boolean;
}

export interface FaceCluster {
  id: string;
  name: string;
  avatar: string;
  appearances: number;
}

export interface SmartTag {
  id: string;
  label: string;
  icon: string; // lucide icon name
  count: number;
  category: "scene" | "object" | "activity" | "moment";
  trending?: boolean;
}

export interface Photo {
  id: string;
  url: string;
  thumb: string;
  width: number;
  height: number;
  uploaderId: string;
  uploadedAt: string;
  faces: string[]; // face cluster ids
  tags: string[]; // tag ids
  reactions: { emoji: string; count: number }[];
  favorite?: boolean;
  caption?: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  coverSeed: string;
  passkey: string;
  createdAt: string;
  expiresIn: "24h" | "7d" | "15d" | "20d";
  eventDate: string;
  location: string;
  participants: number;
  photoCount: number;
  storageUsedMb: number;
  storageLimitMb: number;
}

const img = (seed: string, w = 800, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;
const avatar = (seed: string) =>
  `https://api.dicebear.com/9.x/notionists/svg?seed=${seed}&backgroundType=gradientLinear&backgroundColor=ff6b35,e84393,6c5ce7,f7931e`;

export const currentUser: RoomUser = {
  id: "u-me",
  name: "You",
  avatar: avatar("you"),
  uploads: 12,
  isCreator: true,
};

export const roomUsers: RoomUser[] = [
  currentUser,
  { id: "u-rahul", name: "Rahul", avatar: avatar("rahul"), uploads: 24 },
  { id: "u-aisha", name: "Aisha", avatar: avatar("aisha"), uploads: 18 },
  { id: "u-leo", name: "Leo", avatar: avatar("leo"), uploads: 9 },
  { id: "u-maya", name: "Maya", avatar: avatar("maya"), uploads: 31 },
  { id: "u-noah", name: "Noah", avatar: avatar("noah"), uploads: 6 },
  { id: "u-zoe", name: "Zoe", avatar: avatar("zoe"), uploads: 14 },
  { id: "u-ken", name: "Ken", avatar: avatar("ken"), uploads: 4 },
];

export const faceClusters: FaceCluster[] = [
  { id: "f-rahul", name: "Rahul", avatar: img("face-rahul", 200, 200), appearances: 22 },
  { id: "f-aisha", name: "Aisha", avatar: img("face-aisha", 200, 200), appearances: 19 },
  { id: "f-me", name: "You", avatar: img("face-me", 200, 200), appearances: 17 },
  { id: "f-leo", name: "Leo", avatar: img("face-leo", 200, 200), appearances: 12 },
  { id: "f-maya", name: "Maya", avatar: img("face-maya", 200, 200), appearances: 28 },
  { id: "f-noah", name: "Noah", avatar: img("face-noah", 200, 200), appearances: 8 },
  { id: "f-zoe", name: "Zoe", avatar: img("face-zoe", 200, 200), appearances: 11 },
  { id: "f-unk1", name: "Unknown #1", avatar: img("face-u1", 200, 200), appearances: 5 },
  { id: "f-unk2", name: "Unknown #2", avatar: img("face-u2", 200, 200), appearances: 3 },
];

export const smartTags: SmartTag[] = [
  { id: "t-mountain", label: "Mountain", icon: "Mountain", count: 18, category: "scene", trending: true },
  { id: "t-beach", label: "Beach", icon: "Waves", count: 14, category: "scene" },
  { id: "t-lake", label: "Lake", icon: "Droplets", count: 9, category: "scene" },
  { id: "t-sunset", label: "Sunset", icon: "Sunset", count: 21, category: "scene", trending: true },
  { id: "t-night", label: "Night", icon: "Moon", count: 16, category: "scene" },
  { id: "t-nature", label: "Nature", icon: "Trees", count: 24, category: "scene" },
  { id: "t-food", label: "Food", icon: "UtensilsCrossed", count: 12, category: "object" },
  { id: "t-car", label: "Car", icon: "Car", count: 5, category: "object" },
  { id: "t-pets", label: "Pets", icon: "PawPrint", count: 7, category: "object" },
  { id: "t-stage", label: "Stage", icon: "Mic2", count: 6, category: "object" },
  { id: "t-selfie", label: "Selfie", icon: "User", count: 19, category: "activity" },
  { id: "t-dance", label: "Dance", icon: "Music", count: 11, category: "activity", trending: true },
  { id: "t-sports", label: "Sports", icon: "Trophy", count: 8, category: "activity" },
  { id: "t-group", label: "Group Photo", icon: "Users", count: 22, category: "moment" },
  { id: "t-party", label: "Party", icon: "PartyPopper", count: 17, category: "moment" },
];

const tagPool = smartTags.map((t) => t.id);
const facePool = faceClusters.map((f) => f.id);
const userPool = roomUsers.map((u) => u.id);

function pick<T>(arr: T[], n: number, seed: number): T[] {
  const out: T[] = [];
  const used = new Set<number>();
  let s = seed;
  while (out.length < n && used.size < arr.length) {
    s = (s * 9301 + 49297) % 233280;
    const i = s % arr.length;
    if (!used.has(i)) {
      used.add(i);
      out.push(arr[i]);
    }
  }
  return out;
}

const heights = [700, 1000, 900, 1200, 800, 1100, 950, 1300, 850];
const emojis = ["❤️", "🔥", "😂", "😍", "✨", "🙌"];

export const photos: Photo[] = Array.from({ length: 42 }, (_, i) => {
  const h = heights[i % heights.length];
  const seed = `room-photo-${i}`;
  return {
    id: `p-${i}`,
    url: img(seed, 1200, h + 300),
    thumb: img(seed, 600, h),
    width: 800,
    height: h,
    uploaderId: userPool[i % userPool.length],
    uploadedAt: new Date(Date.now() - i * 1000 * 60 * 47).toISOString(),
    faces: pick(facePool, (i % 4) + 1, i + 7),
    tags: pick(tagPool, (i % 3) + 2, i + 13),
    reactions:
      i % 3 === 0
        ? [
            { emoji: emojis[i % emojis.length], count: (i % 7) + 1 },
            { emoji: emojis[(i + 2) % emojis.length], count: (i % 4) + 1 },
          ]
        : [],
    favorite: i % 11 === 0,
    caption: i % 5 === 0 ? "Captured a moment we'll keep coming back to." : undefined,
  };
});

export const sampleRoom: Room = {
  id: "goa-2026",
  name: "Goa Trip · April Squad",
  description: "5 days, 7 friends, infinite sunsets.",
  coverSeed: "goa-cover",
  passkey: "SUNSET-42",
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
  expiresIn: "15d",
  eventDate: "Apr 12 – Apr 17, 2026",
  location: "Goa, India",
  participants: roomUsers.length,
  photoCount: photos.length,
  storageUsedMb: 1240,
  storageLimitMb: 4096,
};

export const myRooms: Room[] = [
  sampleRoom,
  {
    id: "wedding-r-n",
    name: "R & N · The Wedding",
    description: "Three days of color, music, and family.",
    coverSeed: "wedding-cover",
    passkey: "VOWS-09",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    expiresIn: "20d",
    eventDate: "Mar 02 – Mar 04, 2026",
    location: "Udaipur",
    participants: 23,
    photoCount: 312,
    storageUsedMb: 2890,
    storageLimitMb: 4096,
  },
  {
    id: "bday-29",
    name: "Aisha's 29th",
    description: "Rooftop, fairy lights, terrible karaoke.",
    coverSeed: "bday-cover",
    passkey: "CAKE-29",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    expiresIn: "7d",
    eventDate: "May 24, 2026",
    location: "Bandra Rooftop",
    participants: 14,
    photoCount: 88,
    storageUsedMb: 480,
    storageLimitMb: 2048,
  },
  {
    id: "concert-coldplay",
    name: "Coldplay · Music of the Spheres",
    description: "Wristbands on, phones up.",
    coverSeed: "concert-cover",
    passkey: "STAR-22",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    expiresIn: "24h",
    eventDate: "May 28, 2026",
    location: "DY Patil Stadium",
    participants: 9,
    photoCount: 47,
    storageUsedMb: 220,
    storageLimitMb: 2048,
  },
];

export const activityFeed = [
  { id: "a1", user: "Maya", action: "uploaded 8 photos", time: "2m ago" },
  { id: "a2", user: "Rahul", action: "reacted ❤️ to a photo", time: "11m ago" },
  { id: "a3", user: "Aisha", action: "renamed a face cluster", time: "1h ago" },
  { id: "a4", user: "Leo", action: "joined the room", time: "3h ago" },
  { id: "a5", user: "Zoe", action: "downloaded 12 photos", time: "5h ago" },
];

export const testimonials = [
  {
    name: "Anaya R.",
    role: "Wedding photographer",
    text: "Finally a way to collect everyone's phone photos without a 600-message group chat.",
    avatar: avatar("ana"),
  },
  {
    name: "Marcus D.",
    role: "Event organizer",
    text: "The face filters are wild. I found every photo of the keynote speaker in two clicks.",
    avatar: avatar("marcus"),
  },
  {
    name: "Priya & Kabir",
    role: "Newlyweds",
    text: "Our families uploaded 1,400 photos into one room. Zero apps to install.",
    avatar: avatar("priya"),
  },
];