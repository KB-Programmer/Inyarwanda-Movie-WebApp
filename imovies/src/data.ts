// src/data.ts

export interface Movie {
  id: number | string;
  title: string;
  year?: string;
  poster?: string;
  bgImage?: string;
  description?: string;
  rating?: string;
  duration?: string;
  genre?: string;
  trailerId?: string;
}

export const navLinks = ['Adults', 'Kids', 'Trend', 'My List'] as const;

export const featuredMovie: Movie = {
  id: 'featured',
  title: "THE LITTLE MERMAID",
  year: "2023",
  duration: "2h 14min",
  genre: "Romance",
  rating: "PG",
  description: "A young mermaid makes a deal with a sea witch to trade her beautiful voice for human legs so she can discover the world above water and impress a prince.",
  poster: "https://image.tmdb.org/t/p/original/ym1dxyOk4jFcSl4Q2zmRrA5BEEN.jpg",
  bgImage: "https://images.unsplash.com/photo-1562602833-0f4ab2fc50e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
  trailerId: "kpGo2_d3oYE"
};

export const trendingMovies: Movie[] = [
  {
    id: 1,
    title: "TANK",
    poster: "https://images.unsplash.com/photo-1562602833-0f4ab2fc50e9?w=400"
  },
  {
    id: 2,
    title: "THE LITTLE MERMAID",
    poster: "https://image.tmdb.org/t/p/w500/ym1dxyOk4jFcSl4Q2zmRrA5BEEN.jpg"
  },
  {
    id: 3,
    title: "65",
    poster: "https://image.tmdb.org/t/p/w500/e3f2d4qV3r1tJ4x6h3d2c5q6r7s8.jpg"
  },
  {
    id: 4,
    title: "M3GAN",
    poster: "https://image.tmdb.org/t/p/w500/dlrWhn0G3AtxYUx2D9P2bmzcsvF.jpg"
  },
  {
    id: 5,
    title: "THE PREY",
    poster: "https://images.unsplash.com/photo-1536440136625-cc36cdcf3675?w=400"
  },
  {
    id: 6,
    title: "NOPE",
    poster: "https://image.tmdb.org/t/p/w500/7uRb2tqg8qRe3F2o1G1Z8TnTO8r.jpg"
  }
];

export const watchTrackerItems = [
  { title: "The Little Mermaid", progress: 45 },
  { title: "65", progress: 12 },
  { title: "M3GAN", progress: 78 }
];