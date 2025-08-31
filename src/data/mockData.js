// Mock data untuk development
export const mockArtworks = [
  {
    id: 1,
    title: "Digital Dreams #001",
    description: "Eksplorasi visual tentang mimpi dalam era digital, menggabungkan elemen abstrak dengan teknologi futuristik.",
    artist: "Maya Sari",
    artistId: 1,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&h=500&fit=crop",
    currentPrice: 2500,
    floorPrice: 2000,
    priceChange: 12.5,
    views: 1250,
    likes: 89,
    category: "Abstract",
    tags: ["digital", "abstract", "futuristic"],
    createdAt: "2024-01-15",
    totalShares: 100,
    availableShares: 25,
    sharePrice: 25,
    marketCap: 250000,
    volume24h: 15000,
    colorPalette: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
  },
  {
    id: 2,
    title: "Neon Cityscape",
    description: "Pemandangan kota futuristik dengan cahaya neon yang memukau, mencerminkan kehidupan urban modern.",
    artist: "Andi Pratama",
    artistId: 2,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=500&fit=crop",
    currentPrice: 3200,
    floorPrice: 2800,
    priceChange: -5.2,
    views: 2100,
    likes: 156,
    category: "Cyberpunk",
    tags: ["neon", "city", "cyberpunk"],
    createdAt: "2024-01-10",
    totalShares: 150,
    availableShares: 45,
    sharePrice: 32,
    marketCap: 480000,
    volume24h: 28000,
    colorPalette: ["#FF0080", "#00FFFF", "#8000FF", "#FF8000", "#0080FF"]
  },
  {
    id: 3,
    title: "Organic Flow",
    description: "Karya yang terinspirasi dari bentuk-bentuk organik alam, mengalir dalam harmoni warna yang menenangkan.",
    artist: "Siti Nurhaliza",
    artistId: 3,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop",
    currentPrice: 1800,
    floorPrice: 1500,
    priceChange: 8.7,
    views: 890,
    likes: 67,
    category: "Nature",
    tags: ["organic", "nature", "flow"],
    createdAt: "2024-01-20",
    totalShares: 80,
    availableShares: 20,
    sharePrice: 18,
    marketCap: 144000,
    volume24h: 8500,
    colorPalette: ["#2ECC71", "#3498DB", "#9B59B6", "#F39C12", "#E74C3C"]
  },
  {
    id: 4,
    title: "Geometric Harmony",
    description: "Komposisi geometris yang menciptakan keseimbangan visual melalui bentuk dan warna yang presisi.",
    artist: "Budi Santoso",
    artistId: 4,
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=500&fit=crop",
    currentPrice: 2100,
    floorPrice: 1900,
    priceChange: 15.3,
    views: 1450,
    likes: 102,
    category: "Geometric",
    tags: ["geometric", "harmony", "precision"],
    createdAt: "2024-01-12",
    totalShares: 120,
    availableShares: 35,
    sharePrice: 21,
    marketCap: 252000,
    volume24h: 18000,
    colorPalette: ["#E67E22", "#3498DB", "#2ECC71", "#9B59B6", "#F1C40F"]
  },
  {
    id: 5,
    title: "Ethereal Waves",
    description: "Gelombang eteral yang mengalir dalam ruang digital, menciptakan sensasi ketenangan dan kedamaian.",
    artist: "Dewi Lestari",
    artistId: 5,
    image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=500&h=500&fit=crop",
    currentPrice: 2800,
    floorPrice: 2400,
    priceChange: 6.9,
    views: 1680,
    likes: 124,
    category: "Abstract",
    tags: ["ethereal", "waves", "peaceful"],
    createdAt: "2024-01-18",
    totalShares: 140,
    availableShares: 42,
    sharePrice: 28,
    marketCap: 392000,
    volume24h: 22000,
    colorPalette: ["#74B9FF", "#A29BFE", "#FD79A8", "#FDCB6E", "#6C5CE7"]
  },
  {
    id: 6,
    title: "Cosmic Journey",
    description: "Perjalanan kosmik melalui galaksi yang tak terbatas, menampilkan keindahan alam semesta.",
    artist: "Rizki Ramadhan",
    artistId: 6,
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500&h=500&fit=crop",
    currentPrice: 3500,
    floorPrice: 3000,
    priceChange: 20.1,
    views: 2350,
    likes: 189,
    category: "Space",
    tags: ["cosmic", "space", "galaxy"],
    createdAt: "2024-01-08",
    totalShares: 200,
    availableShares: 60,
    sharePrice: 35,
    marketCap: 700000,
    volume24h: 45000,
    colorPalette: ["#2C3E50", "#8E44AD", "#3498DB", "#E74C3C", "#F39C12"]
  }
]

export const mockArtists = [
  {
    id: 1,
    name: "Maya Sari",
    bio: "Digital artist yang berfokus pada eksplorasi visual tentang teknologi dan mimpi. Lulusan Institut Seni Budaya Indonesia dengan pengalaman 8 tahun di industri kreatif.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    location: "Jakarta, Indonesia",
    joinedDate: "2023-06-15",
    totalArtworks: 24,
    totalSales: 125000,
    followers: 1250,
    following: 89,
    verified: true,
    socialMedia: {
      instagram: "@mayasari_art",
      twitter: "@mayasariart",
      website: "https://mayasari.art"
    },
    specialties: ["Abstract", "Digital Art", "Futuristic"]
  },
  {
    id: 2,
    name: "Andi Pratama",
    bio: "Seniman cyberpunk yang menciptakan karya dengan tema urban dan teknologi. Aktif dalam komunitas seni digital Indonesia.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    location: "Bandung, Indonesia",
    joinedDate: "2023-04-20",
    totalArtworks: 18,
    totalSales: 89000,
    followers: 890,
    following: 156,
    verified: true,
    socialMedia: {
      instagram: "@andipratama_cyber",
      twitter: "@andicyber"
    },
    specialties: ["Cyberpunk", "Urban Art", "Neon"]
  }
]

export const mockTradingData = {
  1: {
    priceHistory: [
      { time: '2024-01-01', open: 2000, high: 2100, low: 1950, close: 2050, volume: 1200 },
      { time: '2024-01-02', open: 2050, high: 2200, low: 2000, close: 2150, volume: 1500 },
      { time: '2024-01-03', open: 2150, high: 2300, low: 2100, close: 2250, volume: 1800 },
      { time: '2024-01-04', open: 2250, high: 2400, low: 2200, close: 2350, volume: 2100 },
      { time: '2024-01-05', open: 2350, high: 2500, low: 2300, close: 2450, volume: 2400 },
      { time: '2024-01-06', open: 2450, high: 2550, low: 2400, close: 2500, volume: 1900 }
    ],
    orderBook: {
      bids: [
        { price: 2480, quantity: 5 },
        { price: 2470, quantity: 8 },
        { price: 2460, quantity: 12 },
        { price: 2450, quantity: 15 },
        { price: 2440, quantity: 20 }
      ],
      asks: [
        { price: 2520, quantity: 3 },
        { price: 2530, quantity: 7 },
        { price: 2540, quantity: 10 },
        { price: 2550, quantity: 14 },
        { price: 2560, quantity: 18 }
      ]
    }
  }
}

export const mockTransactions = [
  {
    id: 1,
    artworkId: 1,
    type: 'buy',
    shares: 5,
    pricePerShare: 25,
    totalAmount: 125,
    timestamp: '2024-01-20T10:30:00Z',
    buyer: 'investor123',
    seller: 'artist_maya'
  },
  {
    id: 2,
    artworkId: 1,
    type: 'sell',
    shares: 2,
    pricePerShare: 28,
    totalAmount: 56,
    timestamp: '2024-01-20T14:15:00Z',
    buyer: 'collector_pro',
    seller: 'investor123'
  }
]