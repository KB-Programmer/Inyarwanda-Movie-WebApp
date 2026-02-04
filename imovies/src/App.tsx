import { useState, useEffect, useRef, useMemo } from 'react';
import { Play, Plus, ChevronLeft, ChevronRight, Search, User, X, Film, Heart, Share2, Star, TrendingUp, MonitorPlay, Calendar, Grid } from 'lucide-react';
// Assuming ./data exists as per your original code. 
// If you don't have this file, remove this import and uncomment the mock data block below.
import { featuredMovie, trendingMovies, watchTrackerItems, type Movie } from './data';

/* 
// --- UNCOMMENT THIS BLOCK IF YOU DO NOT HAVE ./data FILE ---
export type Movie = {
  id: string;
  title: string;
  year: string;
  duration: string;
  rating: string;
  genre: string;
  description: string;
  poster: string;
  bgImage: string;
  trailerId: string;
};

const featuredMovie: Movie = {
  id: 'feat-1',
  title: "Inkotanyi Chronicles",
  year: "2024",
  duration: "2h 10m",
  rating: "PG-13",
  genre: "History / Drama",
  description: "A cinematic masterpiece recounting the resilience and courage of a nation rising from the ashes.",
  poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80",
  bgImage: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1920&q=80",
  trailerId: "kpGo2_d3oYE" // Default Fallback
};

const trendingMovies: Movie[] = Array(10).fill(featuredMovie).map((m, i) => ({ ...m, id: `tr-${i}`, title: `Movie Title ${i+1}` }));
const watchTrackerItems = [
  { title: "Kigali Nights", progress: 45 },
  { title: "Comedy Special", progress: 80 },
  { title: "Mumbai Express", progress: 10 }
];
*/

// --- NEW CATEGORIES LIST (Updated with 'Imbirimbo ziri' and 'Hit') ---
const categories = [
  'Home', 
  'Film Zinyarwanda', 
  'Comedy', 
  'Indian Movies', 
  'Drama', 
  'Action Movie', 
  'Izakunze',
  'Imbirimbo ziri', // New Navigation Item
  'Hit'             // New Navigation Item
];

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const [scrolled, setScrolled] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Safe default initialization
  const [selectedMovie, setSelectedMovie] = useState<Movie>(() => ({
    ...featuredMovie,
    description: featuredMovie.description || "A cinematic masterpiece that redefines the genre. Witness the journey of a lifetime in stunning 4K resolution.",
  }));

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<number | null>(null);

  // --- DATA GENERATION (To create "More Cards" & Categories) ---
  
  // 1. Base extended movies (duplicates for volume)
  const baseExtendedMovies = useMemo(() => {
    return [...trendingMovies, ...trendingMovies, ...trendingMovies].map((movie, index) => ({
      ...movie,
      id: `${movie.id}-ext-${index}`,
      title: index % 2 === 0 ? movie.title : `${movie.title}: Chapter ${index}`,
      trailerId: "kpGo2_d3oYE" // Default generic ID
    }));
  }, []);

  // 2. Filter logic based on Active Tab with DISTINCT Content
  const currentTabMovies = useMemo(() => {
    switch (activeTab) {
      case 'Comedy': // Replaces "Kids"
        const comedyIds = [
            "s02q5_wke5g", // Key & Peele
            "CW_t_x3qIKE", // Mr Bean
            "2Vv-BfVoq4g", // Ed Sheeran / Comedy song
            "iE-05_k6i0k", // Kevin Hart
            "5klV94p7kCg", // Daily Show
            "dzsR86j1LQA"  // Family Feud
        ];
        return Array.from({ length: 12 }).map((_, i) => ({
          id: `comedy-${i}`,
          title: ["Funny Business", "School Pranks", "Crazy Family", "The Stand Up", "Holiday Mishap", "Office Humor"][i % 6] + (i > 5 ? " 2" : ""),
          year: "2023",
          duration: "1h 30m",
          rating: "PG-13",
          genre: "Comedy",
          poster: `https://images.unsplash.com/photo-${[
            '1513151241215-2e6705f34614', // Party/Fun
            '1524860769472-246b6afea403', // Bright
            '1535591732209-4b2a4730103f', // Colorful
            '1485546401409-d319477e9e4d'  // Laughing vibe
          ][i % 4]}?auto=format&fit=crop&w=500&q=80`,
          bgImage: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1920&q=80",
          description: "Get ready to laugh out loud with the funniest movies and stand-up specials.",
          trailerId: comedyIds[i % comedyIds.length] // Real YouTube Links
        }));

      case 'Film Zinyarwanda': // Replaces "Adults"
        const rwandaIds = [
            "vU8dCYocuyI", // The Boy Who Harnessed the Wind (Relevant vibe)
            "7pxEuT3_rQA", // Queen of Katwe
            "eMp9Wf8E1bE", // Sometimes in April
            "q2j35eXkM3Y", // Trees of Peace
            "P3mB92iW-Go", // Generic African Movie Trailer
            "z_4yO8-c6Ms"  // Rwandan Documentary Style
        ];
        return Array.from({ length: 12 }).map((_, i) => ({
          id: `rw-${i}`,
          title: ["Imisozi 1000", "Intore", "Kigali Love", "Amarira y'Urukundo", "The Neighbor", "Mugisha's Choice"][i % 6],
          year: "2024",
          duration: "2h 05m",
          rating: "16+",
          genre: "Local Drama",
          poster: `https://images.unsplash.com/photo-${[
            '1626814026160-2237a95fc5a0', // Dramatic
            '1440404653325-ab127d49abc1', // Landscape/Mood
            '1536440136628-849c177e76a1', // Cinematic
            '1505672678591-685e9c05aa15'  // Nature/Local
          ][i % 4]}?auto=format&fit=crop&w=500&q=80`,
          bgImage: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=1920&q=80",
          description: "The best stories from the heart of Rwanda. Culture, love, and history combined.",
          trailerId: rwandaIds[i % rwandaIds.length]
        }));

      case 'Indian Movies': // Replaces "My List"
        const bollywoodIds = [
            "K0eDlFX9GMc", // RRR
            "8qn_Fvx8q_k", // KGF 2
            "YoHD9XEInc0", // Pathaan
            "Yj0l7i56tba", // Brahmastra
            "7yBnl32-8sc", // Jawan
            "vU5T8c21ZkI"  // Tiger 3
        ];
        return Array.from({ length: 12 }).map((_, i) => ({
          id: `ind-${i}`,
          title: ["Mumbai Dreams", "Chennai Express", "Delhi Sultan", "The Cricketer", "Royal Palace", "Spicy Love Story"][i % 6],
          year: "2023",
          duration: "2h 45m",
          rating: "PG-13",
          genre: "Bollywood",
          poster: `https://images.unsplash.com/photo-${[
            '1620560731460-70f90e326da4', // Colorful/Festive
            '1587132953248-261ef9006903', // Pattern/Color
            '1623943362142-b0606b02a246', // Dance/Vibe
            '1478720568477-152d9b164e63'  // Action
          ][i % 4]}?auto=format&fit=crop&w=500&q=80`,
          bgImage: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1920&q=80",
          description: "Experience the magic of Bollywood with drama, dance, and action.",
          trailerId: bollywoodIds[i % bollywoodIds.length]
        }));

      case 'Drama':
      case 'Action Movie':
        return baseExtendedMovies.slice(5, 17).map((m, i) => ({
             ...m, 
             id: `${activeTab}-${i}`,
             genre: activeTab,
             title: `${activeTab} Hit: ${m.title}`,
             trailerId: "dQw4w9WgXcQ" // Rick roll or generic action trailer
        }));

      case 'Izakunze': // Replaces "Trend"
        return baseExtendedMovies.slice(0, 10).map((m, i) => ({
            ...m,
            trailerId: "kpGo2_d3oYE" // Generic nature/movie trailer
        }));
      
      // --- NEW LOGIC FOR Imbirimbo ziri ---
      case 'Imbirimbo ziri':
        const musicIds = [
            "fB63ztKnGvo", // Burna Boy
            "iq7a39pci_M", // Diamond Platnumz
            "VypP9d1sD6c", // Meddy (Rwandan)
            "hLqYb83Z1j8", // The Ben (Rwandan)
            "17vC8qZILJE", // Davido
            "UNZqm3dxdO8"  // Wizkid
        ];
        return Array.from({ length: 12 }).map((_, i) => ({
           id: `imb-${i}`,
           title: ["Kigali Vibes", "Afro Beat Mix", "Rwandan Soul", "Gospel Hits", "Summer Jam", "Urban Rhythm"][i % 6],
           year: "2024",
           duration: "4m 30s",
           rating: "Music",
           genre: "Music Video",
           poster: `https://images.unsplash.com/photo-${['1511671782779-c97d3d27a1d4', '1493225255756-d9584f8606e9', '1470225620780-dba8ba36b745'][i % 3]}?auto=format&fit=crop&w=500&q=80`,
           bgImage: "https://images.unsplash.com/photo-1514525253440-b393452e3383?auto=format&fit=crop&w=1920&q=80",
           description: "The hottest tracks and music videos trending right now.",
           trailerId: musicIds[i % musicIds.length]
        }));

      // --- NEW LOGIC FOR Hit ---
      case 'Hit':
        const hitIds = [
            "OPf0YbXqDm0", // Uptown Funk
            "JGwWNGJdvx8", // Shape of You
            "YQHsXMglC9A", // Hello
            "RgKAFK5djSk", // See You Again
            "09R8_2nJtjg", // Sugar
        ];
        return baseExtendedMovies.slice(0, 15).map((m, i) => ({
            ...m,
            id: `hit-${i}`,
            title: `Global Hit #${i + 1}`,
            genre: "Top 100",
            rating: "No. 1",
            trailerId: hitIds[i % hitIds.length]
        }));

      case 'Home':
      default:
        // Show the mixed content
        return baseExtendedMovies;
    }
  }, [activeTab, baseExtendedMovies]);

  // Handle Scroll for Navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- AUTO SCROLL (MARQUEE EFFECT) ---
  useEffect(() => {
    const startAutoScroll = () => {
      if (scrollContainerRef.current) {
        if (autoScrollRef.current) clearInterval(autoScrollRef.current);
        autoScrollRef.current = setInterval(() => {
          if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            if (scrollLeft + clientWidth >= scrollWidth - 1) {
              scrollContainerRef.current.scrollTo({ left: 0, behavior: 'auto' });
            } else {
              scrollContainerRef.current.scrollBy({ left: 1, behavior: 'auto' });
            }
          }
        }, 20);
      }
    };
    startAutoScroll();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('mouseenter', () => { if (autoScrollRef.current) clearInterval(autoScrollRef.current); });
      container.addEventListener('mouseleave', startAutoScroll);
    }
    return () => {
      if (autoScrollRef.current) clearInterval(autoScrollRef.current);
      if (container) {
        container.removeEventListener('mouseenter', () => {});
        container.removeEventListener('mouseleave', startAutoScroll);
      }
    };
  }, [activeTab]); // Restart auto-scroll when tab changes

  // --- SCROLL ANIMATION OBSERVER ---
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.animate-on-scroll');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [currentTabMovies]); // Re-run when filtered data changes

  // Manual Scroll
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const amount = 300;
      scrollContainerRef.current.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
    }
  };

  // Handle Movie Selection
  const handleMovieSelect = (movie: Movie) => {
    if (selectedMovie.id === movie.id) return;
    setIsAnimating(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      setSelectedMovie({
        ...movie,
        description: movie.description || "In a world where chaos reigns, one hero rises to challenge the darkness.",
        rating: movie.rating || "HD",
        duration: movie.duration || "1h 55m",
        genre: movie.genre || "Action",
        trailerId: movie.trailerId || "kpGo2_d3oYE",
        bgImage: movie.bgImage || featuredMovie.bgImage
      });
      setIsAnimating(false);
    }, 500);
  };

  const defaultPoster = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80";

  return (
    <div className="app-container">
      
      {/* --- STYLES --- */}
      <style>{`
        :root {
          --bg-color: #050505;
          --primary: #22d3ee;
          --glass-border: rgba(255, 255, 255, 0.08);
          --text-main: #ffffff;
          --text-muted: #9ca3af;
        }

        body {
          margin: 0;
          background-color: var(--bg-color);
          color: var(--text-main);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
          overflow-x: hidden;
        }

        .app-container {
          min-height: 100vh;
          position: relative;
          background-color: var(--bg-color);
        }

        /* --- GLOBAL BUTTON ANIMATION (GROW) --- */
        button {
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s ease, box-shadow 0.2s ease !important;
        }
        button:hover {
          transform: scale(1.1) !important;
        }
        button:active {
          transform: scale(0.95) !important;
        }

        /* --- NEW ANIMATION FOR BACKGROUND CARD (Pan & Zoom) --- */
        @keyframes pan-zoom {
          0% { transform: scale(1) translate(0, 0); }
          50% { transform: scale(1.15) translate(-2%, -2%); }
          100% { transform: scale(1) translate(0, 0); }
        }

        .hero-bg-anim {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          animation: pan-zoom 20s infinite ease-in-out alternate;
          transition: background-image 0.5s ease-in-out;
        }

        /* --- SPECIFIC WATCH NOW GROW ANIMATION --- */
        @keyframes watch-pulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(255, 255, 255, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
        }

        /* --- SPINNER ANIMATION --- */
        @keyframes spin-ring {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .spinner-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .spinner-wrapper::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid transparent;
          border-top-color: var(--primary);
          border-right-color: rgba(34, 211, 238, 0.3);
          animation: spin-ring 1.5s linear infinite;
        }

        /* --- KEYFRAME ANIMATIONS --- */
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shimmer { 
          0% { transform: translateX(-150%) skewX(-15deg); } 
          100% { transform: translateX(200%) skewX(-15deg); } 
        }
        @keyframes equalize {
          0% { height: 3px; }
          50% { height: 12px; }
          100% { height: 3px; }
        }

        .animate-fade-in { animation: fadeIn 0.8s ease-out forwards; }
        .bg-animate { transition: opacity 0.5s ease; }
        
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .animate-on-scroll.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* --- LAYOUT UTILITIES --- */
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .relative { position: relative; }
        .absolute { position: absolute; }
        .inset-0 { top: 0; left: 0; right: 0; bottom: 0; }

        /* --- COMPONENTS --- */
        
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; padding: 1.5rem 2rem; z-index: 100; transition: all 0.4s ease;
          background: linear-gradient(to bottom, rgba(0,0,0,0.8), transparent);
        }
        .navbar.scrolled {
          padding: 0.75rem 2rem; background: rgba(5, 5, 5, 0.85); backdrop-filter: blur(16px); border-bottom: 1px solid var(--glass-border);
        }

        .btn-primary {
          position: relative; overflow: hidden; background: white; color: black; padding: 1rem 2.5rem;
          border-radius: 12px; font-weight: 800; font-size: 1.1rem; border: none; cursor: pointer;
          display: flex; align-items: center; gap: 10px;
          /* Added transition for smooth grow */
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
        }
        .btn-primary::after {
          content: ''; position: absolute; top: 0; left: 0; width: 50%; height: 100%;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0.8), transparent);
          transform: translateX(-150%) skewX(-15deg);
        }
        .btn-primary:hover {
          transform: scale(1.05) translateY(-2px) !important; /* Overrides global slightly for specific feel */
          box-shadow: 0 10px 20px rgba(255,255,255,0.2);
          animation: watch-pulse 2s infinite;
        }
        .btn-primary:hover::after { animation: shimmer 0.6s ease-in-out; }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(10px); color: white;
          padding: 1rem 2.5rem; border-radius: 12px; font-weight: 700; border: 1px solid rgba(255,255,255,0.2);
          cursor: pointer; display: flex; align-items: center; gap: 10px;
        }
        .btn-secondary:hover { background: rgba(255, 255, 255, 0.25); }

        .eq-bar { width: 3px; background: var(--primary); border-radius: 2px; animation: equalize 1s infinite ease-in-out; }
        
        .movie-card {
          flex: 0 0 auto;
          width: 200px;
          cursor: pointer;
          position: relative;
        }

        .card-inner {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
          border: 1px solid rgba(255,255,255,0.1);
          aspect-ratio: 2/3;
        }

        .card-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .card-overlay {
          position: absolute; inset: 0; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: opacity 0.3s ease; backdrop-filter: blur(2px);
        }

        .play-icon-circle {
          width: 50px; height: 50px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center;
          transform: scale(0); transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); border: 1px solid rgba(255,255,255,0.5);
        }

        .movie-card:hover .card-inner { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.6); border-color: var(--primary); }
        .movie-card:hover img { transform: scale(1.1); }
        .movie-card:hover .card-overlay { opacity: 1; }
        .movie-card:hover .play-icon-circle { transform: scale(1); }
        
        .sidebar {
          position: fixed; top: 0; right: 0; bottom: 0; width: 380px;
          background: rgba(10, 10, 10, 0.8); backdrop-filter: blur(20px);
          border-left: 1px solid var(--glass-border); z-index: 40; padding: 2rem; padding-top: 6rem;
          overflow-y: auto; display: none;
        }
        @media (min-width: 1024px) { .sidebar { display: block; } }

        h1 { font-size: 1.5rem; font-weight: 900; letter-spacing: -1px; margin: 0; }
        h2 { font-size: clamp(3rem, 6vw, 5rem); font-weight: 900; line-height: 1; margin-bottom: 1.5rem; text-shadow: 0 4px 20px rgba(0,0,0,0.5); }
        p { line-height: 1.6; color: var(--text-muted); }

        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        .movies-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
            gap: 2rem;
            padding-right: 2rem;
        }

        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
          .hero-content { padding-top: 120px; }
          .carousel-container { padding-right: 20px !important; }
          .movies-grid { padding-right: 0; }
        }
      `}</style>

      {/* --- BACKGROUND --- */}
      <div className={`absolute inset-0 z-0 bg-animate ${isAnimating ? 'opacity-0' : 'opacity-100'}`} style={{ height: '100vh', position: 'fixed' }}>
        <div
          style={{
            backgroundImage: `url(${selectedMovie.bgImage || featuredMovie.bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
            width: '100%',
            height: '100%',
            transform: isAnimating ? 'scale(1.05)' : 'scale(1)',
            transition: 'transform 10s ease-out'
          }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #050505 0%, rgba(5,5,5,0.8) 20%, transparent 60%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #050505 0%, rgba(5,5,5,0.4) 50%, transparent 100%)' }} />
      </div>

      {/* --- HEADER --- */}
      <header className={`navbar flex items-center justify-between ${scrolled ? 'scrolled' : ''}`}>
        <div className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
          <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #22d3ee, #3b82f6)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Film color="white" size={20} />
          </div>
          <h1>iMOVIES</h1>
        </div>

        <nav className="desktop-only" style={{ display: 'flex', gap: '2rem' }}>
          {categories.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none', border: 'none', color: activeTab === tab ? 'white' : 'rgba(255,255,255,0.6)',
                fontWeight: activeTab === tab ? 'bold' : 'normal', cursor: 'pointer', fontSize: '0.95rem', padding: '0.5rem'
              }}
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="desktop-only relative">
            <input type="text" placeholder="Search..." style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '0.6rem 1rem 0.6rem 2.5rem', color: 'white', outline: 'none', width: '200px' }} />
            <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'rgba(255,255,255,0.5)' }} />
          </div>
          <button style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <User size={20} color="white" />
          </button>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <main className="hero-content" style={{ 
        position: 'relative', zIndex: 10, paddingTop: '180px', 
        paddingLeft: 'max(2rem, 5vw)', paddingRight: 'max(2rem, 5vw)', maxWidth: '1200px',
        opacity: isAnimating ? 0 : 1, transform: isAnimating ? 'translateY(20px)' : 'translateY(0)', transition: 'all 0.5s ease-out'
      }}>
        <div className="animate-fade-in" style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
           <span style={{ background: '#e11d48', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
             <TrendingUp size={12} /> #1 in {activeTab}
           </span>
           <span style={{ color: '#facc15', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold', fontSize: '14px' }}><Star size={14} fill="currentColor" /> 9.8</span>
           <span style={{ color: '#ccc', fontSize: '14px' }}>{selectedMovie.year}</span>
           <span style={{ border: '1px solid #555', padding: '2px 6px', borderRadius: '4px', fontSize: '12px', color: '#ccc' }}>{selectedMovie.rating}</span>
        </div>

        <h2 className="animate-fade-in" style={{ animationDelay: '0.1s' }}>{selectedMovie.title}</h2>
        <p className="animate-fade-in" style={{ maxWidth: '600px', fontSize: '1.1rem', marginBottom: '1.5rem', animationDelay: '0.2s' }}>{selectedMovie.description}</p>

        {/* --- NEW ADDITION: LARGE ANIMATED PREVIEW CARD --- */}
        <div className="animate-fade-in" style={{ 
            width: '100%', 
            maxWidth: '500px', 
            height: '180px', /* Larger height */
            borderRadius: '16px', 
            overflow: 'hidden', 
            position: 'relative', 
            marginBottom: '2rem', /* Space before buttons */
            border: '1px solid rgba(255,255,255,0.15)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
            animationDelay: '0.25s'
        }}>
            {/* Animated Image with Opacity */}
            <div 
                key={selectedMovie.id} 
                className="hero-bg-anim"
                style={{ 
                    backgroundImage: `url(${selectedMovie.bgImage})`,
                    opacity: 0.8, /* Added Opacity */
                }}
            />
            
            {/* Gradient Overlay for Fade Effect */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.3), transparent)' }}></div>
            
            {/* Small Label inside the card */}
            <div style={{ position: 'absolute', bottom: '15px', left: '15px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                 <MonitorPlay size={12} color="var(--primary)" /> 
                 <span>Preview Mode</span>
            </div>
        </div>
        {/* ------------------------------------------------ */}

        <div className="animate-fade-in" style={{ display: 'flex', gap: '1rem', animationDelay: '0.3s' }}>
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}><Play fill="black" size={20} /> WATCH NOW</button>
          <button className="btn-secondary"><Plus size={24} /> ADD LIST</button>
        </div>
      </main>

      {/* --- SECTION 1: TRENDING CAROUSEL (AUTO SCROLL) --- */}
      <section style={{ position: 'relative', zIndex: 20, marginTop: '4rem', paddingLeft: 'max(2rem, 5vw)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: 'max(2rem, 5vw)', marginBottom: '1.5rem', maxWidth: 'calc(100% - 380px)' }} className="carousel-container">
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '4px', height: '24px', background: 'var(--primary)', borderRadius: '4px' }}></div>
            {activeTab === 'Home' ? 'Top Picks For You' : `Top in ${activeTab}`}
          </h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => scroll('left')} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', padding: '8px', cursor: 'pointer', color: 'white' }}><ChevronLeft size={20}/></button>
            <button onClick={() => scroll('right')} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', padding: '8px', cursor: 'pointer', color: 'white' }}><ChevronRight size={20}/></button>
          </div>
        </div>

        {/* Carousel Container */}
        {/* We use key={activeTab} to force animation reset when tab changes */}
        <div key={`carousel-${activeTab}`} ref={scrollContainerRef} className="hide-scrollbar" style={{ display: 'flex', overflowX: 'auto', gap: '1.5rem', paddingBottom: '2rem', paddingRight: '400px' }}>
          {currentTabMovies.map((movie, idx) => (
            <div
              key={`${movie.id}-${idx}`}
              className="movie-card animate-on-scroll"
              onClick={() => handleMovieSelect(movie)}
              style={{ transitionDelay: `${(idx % 5) * 100}ms` }} 
            >
              <div className="card-inner">
                <img src={movie.poster || defaultPoster} alt={movie.title} />
                <div className="card-overlay">
                  <div className="play-icon-circle">
                    <Play fill="white" size={20} />
                  </div>
                </div>
              </div>
              <div style={{ marginTop: '10px' }}>
                <h4 style={{ margin: 0, fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{movie.title}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888', marginTop: '4px' }}>
                  <span>{movie.year}</span>
                  <span style={{ width: '3px', height: '3px', background: '#555', borderRadius: '50%' }}></span>
                  <span>{movie.genre || "HD"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- SECTION 2: GRID VIEW (Scroll Animations) --- */}
      <section style={{ position: 'relative', zIndex: 20, marginTop: '2rem', paddingLeft: 'max(2rem, 5vw)', paddingBottom: '8rem', paddingRight: 'max(2rem, 5vw)' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
          <Grid size={24} color="var(--primary)" />
          {activeTab === 'Home' ? 'New Releases' : `All ${activeTab}`}
        </h3>
        
        {/* We use key={activeTab} to force re-render and animation on tab switch */}
        <div key={`grid-${activeTab}`} className="movies-grid" style={{ maxWidth: 'calc(100% - 380px)' }}>
          {currentTabMovies.map((movie, idx) => (
            <div
              key={movie.id}
              className="movie-card animate-on-scroll"
              style={{ width: '100%', transitionDelay: `${(idx % 4) * 50}ms` }} // Stagger effect for grid
              onClick={() => handleMovieSelect(movie)}
            >
              <div className="card-inner">
                <img src={movie.poster || defaultPoster} alt={movie.title} />
                <div className="card-overlay">
                   <div className="play-icon-circle">
                    <Play fill="white" size={20} />
                  </div>
                </div>
              </div>
              <div style={{ marginTop: '10px' }}>
                <h4 style={{ margin: 0, fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{movie.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#888', marginTop: '4px' }}>
                  <span>{movie.year}</span>
                  <span style={{ border: '1px solid #444', padding: '0 4px', borderRadius: '4px' }}>{movie.rating || "HD"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- SIDEBAR --- */}
      <aside className="sidebar">
        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '12px', color: '#888', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MonitorPlay size={14} color="var(--primary)" /> Continue Watching
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {watchTrackerItems.map((item, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', cursor: 'pointer', border: '1px solid transparent', transition: 'all 0.2s' }}
                   onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                   onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '14px', fontWeight: '600' }}>
                  <span>{item.title}</span>
                  <span style={{ color: 'var(--primary)' }}>{item.progress}%</span>
                </div>
                <div style={{ width: '100%', height: '4px', background: '#333', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.progress}%`, height: '100%', background: 'linear-gradient(to right, var(--primary), #3b82f6)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
           <h3 style={{ fontSize: '12px', color: '#888', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={14} color="#a855f7" /> Coming Soon
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[1, 2, 3].map((_, i) => (
              <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <img src={`https://images.unsplash.com/photo-${1550000000000 + i * 500}?w=100&q=80`} style={{ width: '60px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} alt="" />
                <div>
                   <div style={{ fontSize: '11px', color: '#a855f7', fontWeight: 'bold' }}>NOV 1{i}</div>
                   <div style={{ fontWeight: 'bold', marginBottom: '2px' }}>Future Cinema {i+1}</div>
                   <div style={{ fontSize: '12px', color: '#666' }}>Sci-Fi • Thriller</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* --- FOOTER BAR (ANIMATED SPINNER) --- */}
      <div style={{ 
        position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', 
        background: 'rgba(5, 5, 5, 0.85)', backdropFilter: 'blur(16px)', 
        border: '1px solid rgba(255,255,255,0.1)',
        padding: '0.75rem 0.75rem 0.75rem 2rem', borderRadius: '50px', 
        display: 'flex', alignItems: 'center', gap: '3rem', zIndex: 100, 
        boxShadow: '0 15px 50px rgba(0,0,0,0.8)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '12px' }}>
              <div className="eq-bar" style={{ height: '6px', animationDelay: '0s' }}></div>
              <div className="eq-bar" style={{ height: '12px', animationDelay: '0.2s' }}></div>
              <div className="eq-bar" style={{ height: '8px', animationDelay: '0.4s' }}></div>
            </div>
            <span style={{ fontSize: '10px', color: 'var(--primary)', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '1px' }}>Watching</span>
          </div>
          <span style={{ fontSize: '14px', fontWeight: 'bold', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{selectedMovie.title}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: 'none', color: '#888', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Heart size={20}/></button>
          
          {/* SPINNER ANIMATION WRAPPER */}
          <div className="spinner-wrapper">
            <button 
              onClick={() => setIsModalOpen(true)}
              style={{
                width: '48px', height: '48px',
                borderRadius: '50%',
                background: 'white',
                color: 'black',
                border: 'none',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 2 
              }}
            >
              <Play fill="black" size={20} style={{ marginLeft: '2px' }} />
            </button>
          </div>
        </div>
      </div>

      {/* --- MODAL --- */}
      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', backdropFilter: 'blur(5px)' }} onClick={() => setIsModalOpen(false)}>
          <div style={{ width: '100%', maxWidth: '1000px', aspectRatio: '16/9', background: 'black', borderRadius: '16px', overflow: 'hidden', position: 'relative', boxShadow: '0 0 50px rgba(34, 211, 238, 0.2)' }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setIsModalOpen(false)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
              <X size={20} />
            </button>
            <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${selectedMovie.trailerId}?autoplay=1`} title="Trailer" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;