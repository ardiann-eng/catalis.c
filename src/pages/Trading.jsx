import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, TrendingDown, Search, Filter, BarChart3, DollarSign } from 'lucide-react'
import { mockArtworks } from '../data/mockData'
import CandleChart from '../components/CandleChart'

const Trading = () => {
  const [artworks, setArtworks] = useState([])
  const [selectedArtwork, setSelectedArtwork] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('volume')
  const [filterCategory, setFilterCategory] = useState('all')

  useEffect(() => {
    // Simulate API call
    setArtworks(mockArtworks)
    setSelectedArtwork(mockArtworks[0])
  }, [])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatVolume = (volume) => {
    if (volume >= 1000000) {
      return `${(volume / 1000000).toFixed(1)}M`
    } else if (volume >= 1000) {
      return `${(volume / 1000).toFixed(1)}K`
    }
    return volume.toString()
  }

  const formatPercentage = (value) => {
    const sign = value >= 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}%`
  }

  const filteredAndSortedArtworks = artworks
    .filter(artwork => {
      const matchesSearch = artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           artwork.artist.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = filterCategory === 'all' || artwork.category.toLowerCase() === filterCategory.toLowerCase()
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'volume':
          return b.volume24h - a.volume24h
        case 'price':
          return b.currentPrice - a.currentPrice
        case 'change':
          return b.priceChange - a.priceChange
        case 'marketcap':
          return b.marketCap - a.marketCap
        default:
          return 0
      }
    })

  const categories = ['all', 'abstract', 'cyberpunk', 'nature', 'geometric', 'space']
  const sortOptions = [
    { value: 'volume', label: 'Volume 24h' },
    { value: 'price', label: 'Harga' },
    { value: 'change', label: 'Perubahan' },
    { value: 'marketcap', label: 'Market Cap' }
  ]

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">Trading Platform</h1>
          <p className="text-lg text-neutral-600">
            Platform trading karya seni digital dengan analisis real-time dan candle chart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Trading List */}
          <div className="lg:col-span-1">
            <div className="card p-6">
              {/* Search and Filters */}
              <div className="space-y-4 mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Cari karya seni..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <div className="flex space-x-2">
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="flex-1 px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category === 'all' ? 'Semua Kategori' : category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                  
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="flex-1 px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Artwork List */}
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredAndSortedArtworks.map((artwork) => (
                  <div
                    key={artwork.id}
                    onClick={() => setSelectedArtwork(artwork)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md ${
                      selectedArtwork?.id === artwork.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={artwork.image}
                        alt={artwork.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-neutral-900 truncate">
                            {artwork.title}
                          </h3>
                          <div className={`flex items-center space-x-1 text-sm font-medium ${
                            artwork.priceChange >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {artwork.priceChange >= 0 ? (
                              <TrendingUp className="w-3 h-3" />
                            ) : (
                              <TrendingDown className="w-3 h-3" />
                            )}
                            <span>{formatPercentage(artwork.priceChange)}</span>
                          </div>
                        </div>
                        <div className="text-sm text-neutral-600">{artwork.artist}</div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="font-semibold text-neutral-900">
                            {formatPrice(artwork.currentPrice)}
                          </span>
                          <span className="text-xs text-neutral-500">
                            Vol: {formatVolume(artwork.volume24h)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chart and Trading Interface */}
          <div className="lg:col-span-2 space-y-6">
            {selectedArtwork && (
              <>
                {/* Selected Artwork Header */}
                <div className="card p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={selectedArtwork.image}
                      alt={selectedArtwork.title}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-neutral-900">
                        {selectedArtwork.title}
                      </h2>
                      <Link
                        to={`/artist/${selectedArtwork.artistId}`}
                        className="text-neutral-600 hover:text-primary-600 transition-colors"
                      >
                        {selectedArtwork.artist}
                      </Link>
                    </div>
                    <Link
                      to={`/artwork/${selectedArtwork.id}`}
                      className="btn-secondary"
                    >
                      Detail Karya
                    </Link>
                  </div>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-neutral-50 rounded-lg">
                      <div className="text-sm text-neutral-600">Harga Saat Ini</div>
                      <div className="text-lg font-bold text-neutral-900">
                        {formatPrice(selectedArtwork.currentPrice)}
                      </div>
                    </div>
                    <div className="text-center p-3 bg-neutral-50 rounded-lg">
                      <div className="text-sm text-neutral-600">24h Change</div>
                      <div className={`text-lg font-bold ${
                        selectedArtwork.priceChange >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {formatPercentage(selectedArtwork.priceChange)}
                      </div>
                    </div>
                    <div className="text-center p-3 bg-neutral-50 rounded-lg">
                      <div className="text-sm text-neutral-600">Volume 24h</div>
                      <div className="text-lg font-bold text-neutral-900">
                        {formatPrice(selectedArtwork.volume24h)}
                      </div>
                    </div>
                    <div className="text-center p-3 bg-neutral-50 rounded-lg">
                      <div className="text-sm text-neutral-600">Market Cap</div>
                      <div className="text-lg font-bold text-neutral-900">
                        {formatPrice(selectedArtwork.marketCap)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Chart */}
                <CandleChart artworkId={selectedArtwork.id} />

                {/* Trading Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Buy */}
                  <div className="card p-6">
                    <h3 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center">
                      <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
                      Beli Shares
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          Jumlah Shares
                        </label>
                        <input
                          type="number"
                          min="1"
                          defaultValue="1"
                          className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          Harga per Share
                        </label>
                        <input
                          type="number"
                          defaultValue={selectedArtwork.sharePrice}
                          className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="text-sm text-neutral-600">Total Estimasi</div>
                        <div className="text-xl font-bold text-green-700">
                          {formatPrice(selectedArtwork.sharePrice)}
                        </div>
                      </div>
                      <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-lg transition-colors duration-200">
                        <DollarSign className="w-5 h-5 inline mr-2" />
                        Beli Sekarang
                      </button>
                    </div>
                  </div>

                  {/* Sell */}
                  <div className="card p-6">
                    <h3 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center">
                      <TrendingDown className="w-5 h-5 text-red-600 mr-2" />
                      Jual Shares
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          Jumlah Shares
                        </label>
                        <input
                          type="number"
                          min="1"
                          defaultValue="1"
                          className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">
                          Harga per Share
                        </label>
                        <input
                          type="number"
                          defaultValue={selectedArtwork.sharePrice}
                          className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                      </div>
                      <div className="p-3 bg-red-50 rounded-lg">
                        <div className="text-sm text-neutral-600">Total Estimasi</div>
                        <div className="text-xl font-bold text-red-700">
                          {formatPrice(selectedArtwork.sharePrice)}
                        </div>
                      </div>
                      <button className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 rounded-lg transition-colors duration-200">
                        <DollarSign className="w-5 h-5 inline mr-2" />
                        Jual Sekarang
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Trading