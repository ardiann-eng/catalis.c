import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, Share2, Eye, TrendingUp, DollarSign, User, Calendar, Tag, Palette } from 'lucide-react'
import { mockArtworks, mockArtists } from '../data/mockData'
import CandleChart from '../components/CandleChart'
import ColorPalette from '../components/ColorPalette'

const ArtworkDetail = () => {
  const { id } = useParams()
  const [artwork, setArtwork] = useState(null)
  const [artist, setArtist] = useState(null)
  const [isLiked, setIsLiked] = useState(false)
  const [shareAmount, setShareAmount] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const artworkData = mockArtworks.find(art => art.id === parseInt(id))
    const artistData = mockArtists.find(art => art.id === artworkData?.artistId)
    
    setArtwork(artworkData)
    setArtist(artistData)
    setLoading(false)
  }, [id])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleInvestment = () => {
    // Simulate investment process
    alert(`Investasi ${shareAmount} share berhasil! Total: ${formatPrice(shareAmount * artwork.sharePrice)}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!artwork) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">Karya tidak ditemukan</h2>
          <Link to="/" className="btn-primary">Kembali ke Beranda</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Artwork Image */}
          <div className="space-y-6">
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 flex space-x-2">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-3 rounded-full backdrop-blur-sm transition-colors duration-200 ${
                    isLiked
                      ? 'bg-red-500 text-white'
                      : 'bg-white/80 text-neutral-600 hover:bg-white hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                </button>
                <button className="p-3 rounded-full bg-white/80 backdrop-blur-sm text-neutral-600 hover:bg-white transition-colors duration-200">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Color Palette */}
            <ColorPalette colors={artwork.colorPalette} />
          </div>

          {/* Artwork Info */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-4xl font-bold text-neutral-900 mb-4">{artwork.title}</h1>
              <p className="text-lg text-neutral-600 mb-6">{artwork.description}</p>
              
              {/* Artist Info */}
              <Link to={`/artist/${artwork.artistId}`} className="flex items-center space-x-4 p-4 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-colors duration-200">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-neutral-900">{artwork.artist}</div>
                  <div className="text-sm text-neutral-600">Seniman Digital</div>
                </div>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white border border-neutral-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Eye className="w-4 h-4 text-neutral-500" />
                  <span className="text-sm text-neutral-600">Views</span>
                </div>
                <div className="text-2xl font-bold text-neutral-900">{artwork.views.toLocaleString()}</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-neutral-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Heart className="w-4 h-4 text-neutral-500" />
                  <span className="text-sm text-neutral-600">Likes</span>
                </div>
                <div className="text-2xl font-bold text-neutral-900">{artwork.likes}</div>
              </div>
            </div>

            {/* Investment Info */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Informasi Investasi</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-600">Harga per Share</span>
                  <span className="text-xl font-bold text-neutral-900">{formatPrice(artwork.sharePrice)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-600">Total Shares</span>
                  <span className="font-semibold">{artwork.totalShares}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-600">Available Shares</span>
                  <span className="font-semibold text-green-600">{artwork.availableShares}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-600">Market Cap</span>
                  <span className="font-semibold">{formatPrice(artwork.marketCap)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-600">24h Volume</span>
                  <span className="font-semibold">{formatPrice(artwork.volume24h)}</span>
                </div>
              </div>
            </div>

            {/* Investment Form */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">Investasi Sekarang</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Jumlah Shares
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={artwork.availableShares}
                    value={shareAmount}
                    onChange={(e) => setShareAmount(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div className="p-4 bg-neutral-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-neutral-600">Total Investasi</span>
                    <span className="text-xl font-bold text-neutral-900">
                      {formatPrice(shareAmount * artwork.sharePrice)}
                    </span>
                  </div>
                  <div className="text-sm text-neutral-500">
                    {shareAmount} shares × {formatPrice(artwork.sharePrice)}
                  </div>
                </div>
                <button
                  onClick={handleInvestment}
                  className="w-full btn-primary text-lg py-3"
                >
                  <DollarSign className="w-5 h-5 mr-2" />
                  Investasi Sekarang
                </button>
              </div>
            </div>

            {/* Metadata */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-neutral-600">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Dibuat pada {formatDate(artwork.createdAt)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Tag className="w-4 h-4 text-neutral-600" />
                <div className="flex flex-wrap gap-2">
                  {artwork.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trading Chart */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8">Grafik Trading</h2>
          <CandleChart artworkId={artwork.id} />
        </div>
      </div>
    </div>
  )
}

export default ArtworkDetail