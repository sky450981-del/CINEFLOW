// TMDB-structured Mock Dataset for CineVerse Movie Streaming & Discovery

export const HERO_MOVIE = {
  id: "hero-cyber-pulse",
  title: "CyberPulse: 2099",
  tagline: "The line between human and machine is fading forever.",
  overview: "In a rain-drenched megacity controlled by sentient algorithms, a former rogue synth hunter stumbles upon a conspiracy that threatens to rewrite human consciousness.",
  rating: 4.9,
  voteCount: 14820,
  releaseYear: 2026,
  duration: "2h 18m",
  ageRating: "PG-13",
  matchScore: 98,
  director: "Denis Villeneuve",
  genres: ["Sci-Fi", "Action", "Cyberpunk"],
  backdropUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1920&auto=format&fit=crop",
  posterUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
  trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  cast: [
    { id: "c1", name: "Kaelen Voss", character: "Major Jax Mercer", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" },
    { id: "c2", name: "Elena Rostova", character: "Dr. Anya Cross", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop" },
    { id: "c3", name: "Marcus Kane", character: "Director Vance", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop" },
    { id: "c4", name: "Sora Takahashi", character: "Kaito / Unit 9", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop" },
    { id: "c5", name: "Amara Okoye", character: "Nyx", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop" }
  ]
};

export const CATEGORIES = [
  { id: "trending", title: "🔥 Trending Now" },
  { id: "series", title: "📺 TV Series & Shows" },
  { id: "action", title: "💥 Action Blockbusters" },
  { id: "scifi", title: "🚀 Sci-Fi & Quantum Worlds" },
  { id: "comedy", title: "🎭 Comedy & Drama Hits" },
  { id: "top_rated", title: "⭐ Top Rated Masterpieces" }
];

export const MOCK_MOVIES = [
  {
    id: "m-1",
    title: "Shadow Syndicate",
    tagline: "Trust no one. Outrun everyone.",
    overview: "An elite operative framed for high treason races through European safehouses to uncover the shadow council plotting a global blackout.",
    rating: 4.8,
    voteCount: 9420,
    releaseYear: 2025,
    duration: "2h 05m",
    ageRating: "R",
    matchScore: 96,
    category: "trending",
    genres: ["Action", "Thriller", "Mystery"],
    backdropUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    cast: [
      { id: "c10", name: "Christian Bale", character: "Ethan Huntly", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop" },
      { id: "c11", name: "Charlize Theron", character: "Vesper Thorne", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop" }
    ]
  },
  {
    id: "m-2",
    title: "Interstellar Echoes",
    tagline: "Listen closely to the cosmos.",
    overview: "When a deep space telescope captures a harmonious signal from a dying star, an astronaut duo ventures into a wormhole to retrieve humanity's last hope.",
    rating: 4.9,
    voteCount: 18900,
    releaseYear: 2024,
    duration: "2h 42m",
    ageRating: "PG-13",
    matchScore: 99,
    category: "scifi",
    genres: ["Sci-Fi", "Adventure", "Drama"],
    backdropUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    cast: [
      { id: "c12", name: "Matthew McConaughey", character: "Capt. Joseph Cooper", avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop" },
      { id: "c13", name: "Jessica Chastain", character: "Murph Brand", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" }
    ]
  },
  {
    id: "m-3",
    title: "Neon Velocity",
    tagline: "Speed is the only currency.",
    overview: "Underground street racers in Neo-Tokyo gear up for an unmapped night championship where the prize is total freedom from syndicate debts.",
    rating: 4.6,
    voteCount: 6540,
    releaseYear: 2025,
    duration: "1h 52m",
    ageRating: "PG-13",
    matchScore: 92,
    category: "action",
    genres: ["Action", "Crime", "Thriller"],
    backdropUrl: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    cast: [
      { id: "c14", name: "Sung Kang", character: "Ren Tanaka", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop" },
      { id: "c15", name: "Devon Aoki", character: "Kyoko", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop" }
    ]
  },
  {
    id: "m-4",
    title: "The Golden Heist",
    tagline: "Four misfits. One impossible vault.",
    overview: "A charismatic retired burglar gathers a team of eccentric specialists to rob the world's most impenetrable floating casino in Monaco.",
    rating: 4.7,
    voteCount: 8120,
    releaseYear: 2024,
    duration: "2h 10m",
    ageRating: "PG-13",
    matchScore: 94,
    category: "comedy",
    genres: ["Comedy", "Crime", "Action"],
    backdropUrl: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    cast: [
      { id: "c16", name: "Ryan Reynolds", character: "Leo Vance", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop" },
      { id: "c17", name: "Gal Gadot", character: "Camila Ruiz", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop" }
    ]
  },
  {
    id: "m-5",
    title: "Chronicles of Aethelgard",
    tagline: "Before the realm falls, dragon flame will reign.",
    overview: "A young shieldmaiden discovers an ancient medallion that summons the forgotten guardians of the northern peaks to defend against dark warlords.",
    rating: 4.9,
    voteCount: 15400,
    releaseYear: 2025,
    duration: "2h 35m",
    ageRating: "PG-13",
    matchScore: 97,
    category: "top_rated",
    genres: ["Fantasy", "Action", "Adventure"],
    backdropUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    cast: [
      { id: "c18", name: "Freya Allan", character: "Eira Dragonheart", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop" },
      { id: "c19", name: "Mads Mikkelsen", character: "Lord Vane", avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop" }
    ]
  },
  {
    id: "m-6",
    title: "Quantum Horizon",
    tagline: "Beyond parallel realities lies the truth.",
    overview: "Theoretical physicists inadvertently collapse two parallel Earths together, forcing duplicate versions of themselves to fight for planetary existence.",
    rating: 4.8,
    voteCount: 11200,
    releaseYear: 2026,
    duration: "2h 20m",
    ageRating: "PG-13",
    matchScore: 95,
    category: "scifi",
    genres: ["Sci-Fi", "Mystery", "Thriller"],
    backdropUrl: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    cast: [
      { id: "c20", name: "Cillian Murphy", character: "Dr. Arthur Pendelton", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop" },
      { id: "c21", name: "Florence Pugh", character: "Dr. Sarah Lin", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" }
    ]
  },
  {
    id: "m-7",
    title: "Laughing Out Loud",
    tagline: "Love is weird. Family is weirder.",
    overview: "When a mismatched couple accidentally invites both of their chaotic families to an isolated mountain cabin for Thanksgiving, hilarious chaos ensues.",
    rating: 4.5,
    voteCount: 5200,
    releaseYear: 2024,
    duration: "1h 45m",
    ageRating: "PG-13",
    matchScore: 89,
    category: "comedy",
    genres: ["Comedy", "Romance"],
    backdropUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    cast: [
      { id: "c22", name: "Andy Samberg", character: "Ben Miller", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop" },
      { id: "c23", name: "Cristin Milioti", character: "Chloe Jenkins", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop" }
    ]
  },
  {
    id: "m-8",
    title: "Sub Zero: Abyss",
    tagline: "Under 10,000 feet of ice, something woke up.",
    overview: "A deep-sea research expedition in the Mariana Trench encounters a pre-historic biological predator after breaking through thermal crust.",
    rating: 4.7,
    voteCount: 7890,
    releaseYear: 2025,
    duration: "2h 02m",
    ageRating: "R",
    matchScore: 93,
    category: "trending",
    genres: ["Horror", "Sci-Fi", "Action"],
    backdropUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    cast: [
      { id: "c24", name: "Jason Statham", character: "Jonas Taylor", avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop" },
      { id: "c25", name: "Li Bingbing", character: "Suyin Zhang", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop" }
    ]
  },
  {
    id: "s-1",
    type: "series",
    title: "CyberPulse: The Animated Series",
    tagline: "Every signal holds a secret.",
    overview: "Set in Neo-Tokyo 2099, follow rogue synths and netrunners as they uncover corporate conspiracies in action-packed episodes.",
    rating: 4.9,
    voteCount: 12400,
    releaseYear: 2026,
    duration: "S1 : 2 Episodes",
    ageRating: "TV-MA",
    matchScore: 98,
    category: "series",
    genres: ["Sci-Fi", "Animation", "Action"],
    backdropUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    director: "Denis Villeneuve",
    cast: [
      { id: "cs1", name: "Kaelen Voss", character: "Jax Mercer (Voice)", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" }
    ],
    episodes: [
      {
        id: "ep-cp1",
        season: 1,
        episodeNumber: 1,
        title: "Initiation Protocol",
        description: "Rogue synth hunter Jax discovers a hidden binary code inside corporate firewall systems.",
        durationMinutes: 45,
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
      },
      {
        id: "ep-cp2",
        season: 1,
        episodeNumber: 2,
        title: "Neon Overdrive",
        description: "A high-speed pursuit through Neo-Tokyo underground netways reveals enemy synthetics.",
        durationMinutes: 50,
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
      }
    ]
  },
  {
    id: "s-2",
    type: "series",
    title: "Quantum Realm: Season 1",
    tagline: "Multiverse collapse is imminent.",
    overview: "A team of theoretical astrophysicists navigate alternate timeline dimensions to prevent total reality disintegration.",
    rating: 4.8,
    voteCount: 9150,
    releaseYear: 2025,
    duration: "S1 : 2 Episodes",
    ageRating: "TV-14",
    matchScore: 95,
    category: "series",
    genres: ["Sci-Fi", "Drama", "Mystery"],
    backdropUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    director: "Christopher Nolan",
    cast: [
      { id: "cs2", name: "Cillian Murphy", character: "Dr. Pendelton", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop" }
    ],
    episodes: [
      {
        id: "ep-qr1",
        season: 1,
        episodeNumber: 1,
        title: "The Singularity Gate",
        description: "Astrophysicists open a rift to an alternate timeline, uncovering shocking truths.",
        durationMinutes: 55,
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      },
      {
        id: "ep-qr2",
        season: 1,
        episodeNumber: 2,
        title: "Parallel Divergence",
        description: "The team encounters duplicate versions of themselves across parallel dimensions.",
        durationMinutes: 52,
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
      }
    ]
  },
  {
    id: "s-avatar",
    type: "series",
    title: "Avatar: The Last Airbender",
    tagline: "Water. Earth. Fire. Air.",
    overview: "A young boy known as the Avatar must master the four elemental powers to save the world, and fight against a ruthless enemy.",
    rating: 4.9,
    voteCount: 24500,
    releaseYear: 2024,
    duration: "S1 : 2 Episodes",
    ageRating: "TV-PG",
    matchScore: 99,
    category: "series",
    genres: ["Fantasy", "Action", "Adventure"],
    backdropUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    director: "Michael Dante DiMartino",
    cast: [
      { id: "ca1", name: "Gordon Cormier", character: "Aang", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop" },
      { id: "ca2", name: "Kiawentiio", character: "Katara", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop" }
    ],
    episodes: [
      {
        id: "ep-a1",
        season: 1,
        episodeNumber: 1,
        title: "The Boy in the Iceberg",
        description: "Katara and Sokka discover a young boy frozen inside an iceberg with mysterious airbending powers.",
        durationMinutes: 60,
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
      },
      {
        id: "ep-a2",
        season: 1,
        episodeNumber: 2,
        title: "The Avatar Returns",
        description: "Prince Zuko attacks the Southern Water Tribe searching for the Avatar.",
        durationMinutes: 48,
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
      }
    ]
  },
  {
    id: "s-bloodsisters",
    type: "series",
    title: "Blood Sisters",
    tagline: "Bound by secret. Hunted by destiny.",
    overview: "Two best friends are forced to go on the run after a wealthy groom mysteriously disappears on his wedding day.",
    rating: 4.8,
    voteCount: 16200,
    releaseYear: 2025,
    duration: "S1 : 2 Episodes",
    ageRating: "TV-MA",
    matchScore: 96,
    category: "series",
    genres: ["Drama", "Thriller", "Crime"],
    backdropUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop",
    posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    director: "Biyi Bandele",
    cast: [
      { id: "cb1", name: "Ini Dima-Okojie", character: "Sarah", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" },
      { id: "cb2", name: "Nancy Isime", character: "Kemi", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop" }
    ],
    episodes: [
      {
        id: "ep-bs1",
        season: 1,
        episodeNumber: 1,
        title: "The Wedding Day",
        description: "A lavish wedding takes a deadly turn when secret tensions erupt between powerful families.",
        durationMinutes: 58,
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
      },
      {
        id: "ep-bs2",
        season: 1,
        episodeNumber: 2,
        title: "On the Run",
        description: "Sarah and Kemi flee Lagos while law enforcement and mercenary hunters close in.",
        durationMinutes: 52,
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
      }
    ]
  }
];

export const INITIAL_REVIEWS = {
  "hero-cyber-pulse": [
    {
      id: "rev-1",
      userName: "Alex Rivers",
      userAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      comment: "Visually breathtaking! The cinematography and neon color palette rival Blade Runner 2049. Absolute sci-fi masterpiece.",
      date: "2 days ago"
    },
    {
      id: "rev-2",
      userName: "Samantha Wu",
      userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
      rating: 4,
      comment: "Phenomenal score by Hans Zimmer. The plot twists in the second act kept me at the edge of my seat!",
      date: "1 week ago"
    }
  ],
  "m-1": [
    {
      id: "rev-3",
      userName: "David Miller",
      userAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      comment: "Non-stop action from minute 1. The car chase through Paris was insane!",
      date: "3 days ago"
    }
  ],
  "m-2": [
    {
      id: "rev-4",
      userName: "Marcus Brody",
      userAvatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      comment: "An emotional roller coaster across time and space. Unbelievable visuals.",
      date: "5 days ago"
    }
  ]
};
