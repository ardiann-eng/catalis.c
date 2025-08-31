import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, Eye, Heart, DollarSign, Users, Palette, ArrowRight } from 'lucide-react'
import ArtworkCard from '../components/ArtworkCard'
import { mockArtworks } from '../data/mockData'

const Home = () => {
  const [featuredArtworks, setFeaturedArtworks] = useState([])
  const [stats, setStats] = useState({
    totalInvestment: '2.5M',
    activeArtists: '150+',
    artworksSold: '500+',
    avgReturn: '15.2%'
  })

  useEffect(() => {
    // Simulate API call
    setFeaturedArtworks(mockArtworks.slice(0, 6))
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-6">
              Investasi dalam
              <span className="text-gradient block">Karya Seni Digital</span>
            </h1>
            <p className="text-xl text-neutral-600 mb-8 max-w-3xl mx-auto">
              Platform revolusioner yang menghubungkan investor dengan seniman. 
              Dapatkan royalti 100% untuk pencipta dan return investasi yang menarik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/investment" className="btn-primary text-lg px-8 py-3">
                Mulai Investasi
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link to="/trading" className="btn-secondary text-lg px-8 py-3">
                Lihat Trading
                <TrendingUp className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent-200 rounded-full opacity-20 animate-pulse-slow animation-delay-400"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary-300 rounded-full opacity-30 animate-pulse-slow animation-delay-200"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                ${stats.totalInvestment}
              </div>
              <div className="text-neutral-600">Total Investasi</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent-600 mb-2">
                {stats.activeArtists}
              </div>
              <div className="text-neutral-600">Artist Aktif</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                {stats.artworksSold}
              </div>
              <div className="text-neutral-600">Karya Terjual</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent-600 mb-2">
                {stats.avgReturn}
              </div>
              <div className="text-neutral-600">Rata-rata Return</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Karya Seni Unggulan
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Temukan karya seni digital terbaik dari seniman berbakat dengan potensi investasi tinggi
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArtworks.map((artwork, index) => (
              <div key={artwork.id} className={`animate-fade-in animation-delay-${index * 200}`}>
                <ArtworkCard artwork={artwork} />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/investment" className="btn-primary text-lg px-8 py-3">
              Lihat Semua Karya
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Mengapa Catalis Creative?
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Platform yang dirancang khusus untuk ekosistem seni digital modern
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card p-8 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                Royalti 100%
              </h3>
              <p className="text-neutral-600">
                Seniman mendapatkan 100% royalti dari setiap transaksi karya mereka
              </p>
            </div>
            
            <div className="card p-8 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                Trading Real-time
              </h3>
              <p className="text-neutral-600">
                Sistem trading dengan candle chart untuk melacak nilai investasi secara real-time
              </p>
            </div>
            
            <div className="card p-8 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Palette className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                AI Color Extraction
              </h3>
              <p className="text-neutral-600">
                Ekstraksi palet warna otomatis dan pemilihan font yang harmonis dengan karya
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home