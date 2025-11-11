export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  image: string;
  price: number;
};

export const categories = [
  "Concerts",
  "Sports",
  "Comedy",
  "Theatre",
  "Workshops",
];

export const events: Event[] = [
  {
    id: "e1",
    title: "Aurora Live in Concert",
    description: "Experience an unforgettable night of music and lights.",
    date: "2025-12-05",
    time: "7:00 PM",
    location: "JLN Stadium, Delhi",
    category: "Concerts",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop",
    price: 1499,
  },
  {
    id: "e2",
    title: "Pro League Finals",
    description: "Championship showdown with electrifying action.",
    date: "2025-11-28",
    time: "6:30 PM",
    location: "Wankhede Stadium, Mumbai",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop",
    price: 999,
  },
  {
    id: "e3",
    title: "Laugh Riot: Stand-up Night",
    description: "Top comedians bringing the house down.",
    date: "2025-11-22",
    time: "8:00 PM",
    location: "Phoenix Arena, Hyderabad",
    category: "Comedy",
    image: "https://images.unsplash.com/photo-1438557068880-c5f474830377?q=80&w=1200&auto=format&fit=crop",
    price: 699,
  },
  {
    id: "e4",
    title: "Shakespeare in the Park",
    description: "An open-air theatrical performance under the stars.",
    date: "2025-12-10",
    time: "5:30 PM",
    location: "Cubbon Park, Bengaluru",
    category: "Theatre",
    image: "https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?q=80&w=1200&auto=format&fit=crop",
    price: 499,
  },
  {
    id: "e5",
    title: "Creative Coding Workshop",
    description: "Learn generative art and creative coding with JS.",
    date: "2025-11-30",
    time: "10:00 AM",
    location: "WeWork, Pune",
    category: "Workshops",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    price: 1299,
  },
  {
    id: "e6",
    title: "Indie Nights Festival",
    description: "A celebration of indie bands and artists.",
    date: "2025-12-18",
    time: "6:00 PM",
    location: "Huda Grounds, Gurgaon",
    category: "Concerts",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
    price: 1599,
  },
  {
    id: "e7",
    title: "City Marathon 2025",
    description: "Run for a cause with thousands of participants.",
    date: "2025-12-01",
    time: "5:00 AM",
    location: "Marine Drive, Mumbai",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1520975922203-b27008b32545?q=80&w=1200&auto=format&fit=crop",
    price: 399,
  },
  {
    id: "e8",
    title: "Improv Night Special",
    description: "Unscripted comedy and audience participation.",
    date: "2025-11-27",
    time: "7:30 PM",
    location: "Indiranagar, Bengaluru",
    category: "Comedy",
    image: "https://images.unsplash.com/photo-1485203665302-548a1845f0a4?q=80&w=1200&auto=format&fit=crop",
    price: 599,
  },
];
