import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Eye, TrendingUp, DollarSign, User } from 'lucide-react'

const ArtworkCard = ({ artwork }) => {
  const [isLiked, setIsLiked] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatPercentage = (value) => {
    const sign = value >= 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}%`
  }

  return (
    <div className="card group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square">
        <img
          src={artwork.image}
          alt={artwork.title}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Loading Skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-200 via-neutral-300 to-neutral-200 animate-pulse" />
        )}
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
        
        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.preventDefault()
              setIsLiked(!isLiked)
            }}
            className={`p-2 rounded-full backdrop-blur-sm transition-colors duration-200 ${
              isLiked
                ? 'bg-red-500 text-white'
                : 'bg-white/80 text-neutral-600 hover:bg-white hover:text-red-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <div className="p-2 rounded-full bg-white/80 backdrop-blur-sm text-neutral-600">
            <Eye className="w-4 h-4" />
          </div>
        </div>
        
        {/* Price Change Indicator */}
        <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className={`px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm ${
            artwork.priceChange >= 0
              ? 'bg-green-500/90 text-white'
              : 'bg-red-500/90 text-white'
          }`}>
            <TrendingUp className={`w-3 h-3 inline mr-1 ${
              artwork.priceChange < 0 ? 'rotate-180' : ''
            }`} />
            {formatPercentage(artwork.priceChange)}
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        {/* Artist Info */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <Link
            to={`/artist/${artwork.artistId}`}
            className="text-sm text-neutral-600 hover:text-primary-600 transition-colors"
          >
            {artwork.artist}
          </Link>
        </div>
        
        {/* Title */}
        <Link to={`/artwork/${artwork.id}`}>
          <h3 className="text-lg font-semibold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
            {artwork.title}
          </h3>
        </Link>
        
        {/* Description */}
        <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
          {artwork.description}
        </p>
        
        {/* Price and Stats */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-2xl font-bold text-neutral-900">
              {formatPrice(artwork.currentPrice)}
            </div>
            <div className="text-sm text-neutral-500">
              Floor: {formatPrice(artwork.floorPrice)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-neutral-600">
              {artwork.views} views
            </div>
            <div className="text-sm text-neutral-600">
              {artwork.likes} likes
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Link
            to={`/artwork/${artwork.id}`}
            className="flex-1 btn-primary text-center"
          >
            <DollarSign className="w-4 h-4 inline mr-1" />
            Investasi
          </Link>
          <Link
            to={`/trading?artwork=${artwork.id}`}
            className="flex-1 btn-secondary text-center"
          >
            <TrendingUp className="w-4 h-4 inline mr-1" />
            Trading
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ArtworkCard