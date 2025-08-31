import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, TrendingDown, DollarSign, PieChart, BarChart3, Eye, Heart, Filter } from 'lucide-react'
import { mockArtworks } from '../data/mockData'
import ArtworkCard from '../components/ArtworkCard'

const Investment = () => {
  const [artworks, setArtworks] = useState([])
  const [portfolio, setPortfolio] = useState({
    totalValue: 15750,
    totalInvested: 12500,
    totalReturn: 3250,
    returnPercentage: 26.0,
    activeInvestments: 8
  })
  const [filterBy, setFilterBy] = useState('all')
  const [sortBy, setSortBy] = useState('potential')

  useEffect(() => {
    // Simulate API call
    setArtworks(mockArtworks)
  }, [])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatPercentage = (value) => {
    const sign = value >= 0 ? '+' : ''
    return `${sign}${value.toFixed(1)}%`
  }

  const getInvestmentPotential = (artwork) => {
    // Simple algorithm to calculate investment potential
    const priceGrowth = artwork.priceChange
    const volumeScore = artwork.volume24h / 10000
    const popularityScore = (artwork.views + artwork.likes) / 100
    
    return (priceGrowth * 0.4 + volumeScore * 0.3 + popularityScore * 0.3).toFixed(1)
  }

  const filteredAndSortedArtworks = artworks
    .filter(artwork => {
      if (filterBy === 'all') return true
      if (filterBy === 'trending') return artwork.priceChange > 0
      if (filterBy === 'new') return new Date(artwork.createdAt) > new Date('2024-01-15')
      if (filterBy === 'low-price') return artwork.currentPrice < 2500
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'potential':
          return parseFloat(getInvestmentPotential(b)) - parseFloat(getInvestmentPotential(a))
        case 'price-low':
          return a.currentPrice - b.currentPrice
        case 'price-high':
          return b.currentPrice - a.currentPrice
        case 'change':
          return b.priceChange - a.priceChange
        default:
          return 0
      }
    })

  const filterOptions = [
    { value: 'all', label: 'Semua Karya' },
    { value: 'trending', label: 'Trending' },
    { value: 'new', label: 'Terbaru' },
    { value: 'low-price', label: 'Harga Terjangkau' }
  ]

  const sortOptions = [
    { value: 'potential', label: 'Potensi Tertinggi' },
    { value: 'price-low', label: 'Harga Terendah' },
    { value: 'price-high', label: 'Harga Tertinggi' },
    { value: 'change', label: 'Perubahan Harga' }
  ]

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">Investment Dashboard</h1>
          <p className="text-lg text-neutral-600">
            Kelola portfolio investasi karya seni digital Anda dan temukan peluang baru
          </p>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary-600" />
              </div>
              <div className={`text-sm font-medium px-2 py-1 rounded-full ${
                portfolio.returnPercentage >= 0 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {formatPercentage(portfolio.returnPercentage)}
              </div>
            </div>
            <div className="text-2xl font-bold text-neutral-900 mb-1">
              {formatPrice(portfolio.totalValue)}
            </div>
            <div className="text-sm text-neutral-600">Total Portfolio</div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-green-600 mb-1">
              {formatPrice(portfolio.totalReturn)}
            </div>
            <div className="text-sm text-neutral-600">Total Return</div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-neutral-900 mb-1">
              {formatPrice(portfolio.totalInvested)}
            </div>
            <div className="text-sm text-neutral-600">Total Invested</div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center">
                <PieChart className="w-6 h-6 text-accent-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-neutral-900 mb-1">
              {portfolio.activeInvestments}
            </div>
            <div className="text-sm text-neutral-600">Active Investments</div>
          </div>
        </div>

        {/* Investment Opportunities */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4 sm:mb-0">
              Peluang Investasi
            </h2>
            
            {/* Filters */}
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {filterOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Investment Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedArtworks.map((artwork, index) => (
              <div key={artwork.id} className={`animate-fade-in animation-delay-${(index % 3) * 200}`}>
                <div className="relative">
                  <ArtworkCard artwork={artwork} />
                  
                  {/* Investment Potential Badge */}
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Potensi: {getInvestmentPotential(artwork)}/10
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Investment Tips */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tips */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-neutral-900 mb-4">Tips Investasi</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary-600 text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-neutral-900">Diversifikasi Portfolio</h4>
                  <p className="text-sm text-neutral-600">Investasikan pada berbagai kategori dan artist untuk mengurangi risiko</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary-600 text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-neutral-900">Riset Artist</h4>
                  <p className="text-sm text-neutral-600">Pelajari track record dan gaya artist sebelum berinvestasi</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary-600 text-sm font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-neutral-900">Monitor Tren</h4>
                  <p className="text-sm text-neutral-600">Ikuti tren pasar dan perubahan harga secara berkala</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary-600 text-sm font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-medium text-neutral-900">Investasi Jangka Panjang</h4>
                  <p className="text-sm text-neutral-600">Karya seni cenderung mengalami apresiasi nilai dalam jangka panjang</p>
                </div>
              </div>
            </div>
          </div>

          {/* Market Insights */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-neutral-900 mb-4">Market Insights</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="font-medium text-green-800">Trending Up</span>
                </div>
                <p className="text-sm text-green-700">
                  Kategori Abstract dan Cyberpunk mengalami kenaikan 15% minggu ini
                </p>
              </div>
              
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Eye className="w-4 h-4 text-blue-600" />
                  <span className="font-medium text-blue-800">Hot Artists</span>
                </div>
                <p className="text-sm text-blue-700">
                  Maya Sari dan Rizki Ramadhan menjadi artist paling dicari bulan ini
                </p>
              </div>
              
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Heart className="w-4 h-4 text-purple-600" />
                  <span className="font-medium text-purple-800">Community Favorite</span>
                </div>
                <p className="text-sm text-purple-700">
                  Karya dengan tema Space dan Nature mendapat engagement tertinggi
                </p>
              </div>
              
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center space-x-2 mb-2">
                  <DollarSign className="w-4 h-4 text-orange-600" />
                  <span className="font-medium text-orange-800">Price Alert</span>
                </div>
                <p className="text-sm text-orange-700">
                  Beberapa karya premium mengalami koreksi harga, peluang entry yang baik
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Investment