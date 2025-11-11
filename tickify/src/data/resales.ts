export type ResaleTicket = {
  id: string;
  eventName: string;
  originalPrice: number;
  resellPrice: number;
  date: string;
  image: string;
};

export const resaleListings: ResaleTicket[] = [
  {
    id: "r1",
    eventName: "Aurora Live in Concert",
    originalPrice: 1499,
    resellPrice: 1299,
    date: "2025-12-05",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "r2",
    eventName: "Pro League Finals",
    originalPrice: 999,
    resellPrice: 850,
    date: "2025-11-28",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop",
  },
];
