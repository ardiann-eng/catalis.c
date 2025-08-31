import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MapPin, Calendar, Eye, Heart, TrendingUp, Award, Users, Palette } from 'lucide-react'
import { mockArtists, mockArtworks } from '../data/mockData'
import ArtworkCard from '../components/ArtworkCard'

const Artist = () => {
  const { id } = useParams()
  const [artist, setArtist] = useState(null)
  const [artworks, setArtworks] = useState([])
  const [activeTab, setActiveTab] = useState('portfolio')
  const [isFollowing, setIsFollowing] = useState(false)

  useEffect(() => {
    // If ID is provided, show specific artist, otherwise show all artists
    if (id) {
      const foundArtist = mockArtists.find(a => a.id === parseInt(id))
      setArtist(foundArtist)
      
      // Filter artworks by artist
      const artistArtworks = mockArtworks.filter(artwork => artwork.artist.id === parseInt(id))
      setArtworks(artistArtworks)
    } else {
      // Show all artists
      setArtist(null)
      setArtworks([])
    }
  }, [id])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  const calculateTotalValue = (artistArtworks) => {
    return artistArtworks.reduce((total, artwork) => total + artwork.currentPrice, 0)
  }

  const calculateAveragePrice = (artistArtworks) => {
    if (artistArtworks.length === 0) return 0
    return calculateTotalValue(artistArtworks) / artistArtworks.length
  }

  // If no specific artist ID, show all artists
  if (!id) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-neutral-900 mb-4">Featured Artists</h1>
            <p className="text-lg text-neutral-600">
              Temukan dan ikuti artist terbaik di platform Catalis Creative
            </p>
          </div>

          {/* Artists Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockArtists.map((artist, index) => {
              const artistArtworks = mockArtworks.filter(artwork => artwork.artist.id === artist.id)
              const totalValue = calculateTotalValue(artistArtworks)
              const averagePrice = calculateAveragePrice(artistArtworks)

              return (
                <Link
                  key={artist.id}
                  to={`/artist/${artist.id}`}
                  className={`card p-6 hover:shadow-xl transition-all duration-300 animate-fade-in animation-delay-${index * 200}`}
                >
                  {/* Artist Avatar */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-primary-400 to-accent-400">
                      <img
                        src={artist.avatar}
                        alt={artist.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-neutral-900">{artist.name}</h3>
                      <p className="text-neutral-600 flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {artist.location}
                      </p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600">{artistArtworks.length}</div>
                      <div className="text-sm text-neutral-600">Karya</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent-600">{formatNumber(artist.followers)}</div>
                      <div className="text-sm text-neutral-600">Followers</div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-neutral-600 text-sm mb-4 line-clamp-3">{artist.bio}</p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {artist.specialties.slice(0, 3).map((specialty, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>

                  {/* Portfolio Value */}
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-neutral-600">Portfolio Value</span>
                      <span className="font-semibold text-neutral-900">{formatPrice(totalValue)}</span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // Show specific artist profile
  if (!artist) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Artist tidak ditemukan</h2>
          <Link to="/artist" className="text-primary-600 hover:text-primary-700">
            Kembali ke daftar artist
          </Link>
        </div>
      </div>
    )
  }

  const totalValue = calculateTotalValue(artworks)
  const averagePrice = calculateAveragePrice(artworks)
  const totalViews = artworks.reduce((total, artwork) => total + artwork.views, 0)
  const totalLikes = artworks.reduce((total, artwork) => total + artwork.likes, 0)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary-50 to-accent-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
            {/* Artist Avatar */}
            <div className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-br from-primary-400 to-accent-400 flex-shrink-0">
              <img
                src={artist.avatar}
                alt={artist.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Artist Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-neutral-900 mb-2">{artist.name}</h1>
                  <p className="text-lg text-neutral-600 flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    {artist.location}
                  </p>
                </div>
                
                <button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`mt-4 sm:mt-0 px-6 py-3 rounded-lg font-medium transition-colors ${
                    isFollowing
                      ? 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>

              <p className="text-neutral-700 mb-6 max-w-2xl">{artist.bio}</p>

              {/* Specialties */}
              <div className="flex flex-wrap gap-2 mb-6">
                {artist.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-white/80 text-primary-700 text-sm rounded-full border border-primary-200"
                  >
                    {specialty}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{artworks.length}</div>
                  <div className="text-sm text-neutral-600">Karya</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent-600">{formatNumber(artist.followers)}</div>
                  <div className="text-sm text-neutral-600">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{formatNumber(totalViews)}</div>
                  <div className="text-sm text-neutral-600">Total Views</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-500">{formatNumber(totalLikes)}</div>
                  <div className="text-sm text-neutral-600">Total Likes</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Tabs */}
          <div className="flex space-x-8 border-b border-neutral-200 mb-8">
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'portfolio'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700'
              }`}
            >
              Portfolio
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'stats'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700'
              }`}
            >
              Statistics
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'about'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-neutral-500 hover:text-neutral-700'
              }`}
            >
              About
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'portfolio' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-neutral-900">Portfolio Karya</h2>
                <div className="text-sm text-neutral-600">
                  {artworks.length} karya • Total value: {formatPrice(totalValue)}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {artworks.map((artwork, index) => (
                  <div key={artwork.id} className={`animate-fade-in animation-delay-${(index % 3) * 200}`}>
                    <ArtworkCard artwork={artwork} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Performance Metrics */}
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-neutral-900 mb-6">Performance Metrics</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <Award className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <div className="font-medium text-neutral-900">Average Price</div>
                        <div className="text-sm text-neutral-600">Per artwork</div>
                      </div>
                    </div>
                    <div className="text-xl font-bold text-neutral-900">{formatPrice(averagePrice)}</div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium text-neutral-900">Portfolio Growth</div>
                        <div className="text-sm text-neutral-600">Last 30 days</div>
                      </div>
                    </div>
                    <div className="text-xl font-bold text-green-600">+12.5%</div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center">
                        <Eye className="w-5 h-5 text-accent-600" />
                      </div>
                      <div>
                        <div className="font-medium text-neutral-900">Engagement Rate</div>
                        <div className="text-sm text-neutral-600">Views to likes ratio</div>
                      </div>
                    </div>
                    <div className="text-xl font-bold text-neutral-900">
                      {((totalLikes / totalViews) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-neutral-900 mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <div className="font-medium text-neutral-900">New artwork published</div>
                      <div className="text-sm text-neutral-600">"Cosmic Dreams" • 2 days ago</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <div className="font-medium text-neutral-900">Price update</div>
                      <div className="text-sm text-neutral-600">"Digital Serenity" increased by 15% • 5 days ago</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <div>
                      <div className="font-medium text-neutral-900">Achievement unlocked</div>
                      <div className="text-sm text-neutral-600">Reached 1K followers • 1 week ago</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                    <div>
                      <div className="font-medium text-neutral-900">Featured artwork</div>
                      <div className="text-sm text-neutral-600">"Abstract Harmony" featured on homepage • 2 weeks ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Artist Story */}
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">Artist Story</h3>
                <div className="prose prose-neutral max-w-none">
                  <p className="text-neutral-700 mb-4">
                    {artist.name} adalah seorang digital artist yang telah berkecimpung di dunia seni digital 
                    selama lebih dari 5 tahun. Dengan latar belakang pendidikan seni rupa, {artist.name.split(' ')[0]} 
                    mengembangkan gaya unik yang memadukan elemen tradisional dengan teknologi modern.
                  </p>
                  <p className="text-neutral-700 mb-4">
                    Karya-karya {artist.name.split(' ')[0]} telah dipamerkan di berbagai galeri virtual dan 
                    mendapat apresiasi dari kolektor seni digital internasional. Filosofi berkarya {artist.name.split(' ')[0]} 
                    adalah menciptakan harmoni antara emosi manusia dan estetika digital.
                  </p>
                  <p className="text-neutral-700">
                    Saat ini, {artist.name.split(' ')[0]} fokus pada eksplorasi tema-tema futuristik dan 
                    spiritual dalam karya-karyanya, dengan harapan dapat menginspirasi generasi artist muda 
                    untuk terus berkarya dan berinovasi.
                  </p>
                </div>
              </div>

              {/* Contact & Social */}
              <div className="space-y-6">
                <div className="card p-6">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-neutral-400" />
                      <span className="text-neutral-700">{artist.location}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-neutral-400" />
                      <span className="text-neutral-700">Joined {artist.joinedDate}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Palette className="w-5 h-5 text-neutral-400" />
                      <span className="text-neutral-700">Specializes in {artist.specialties.join(', ')}</span>
                    </div>
                  </div>
                </div>

                <div className="card p-6">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-4">Achievements</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                        <Award className="w-4 h-4 text-yellow-600" />
                      </div>
                      <div>
                        <div className="font-medium text-neutral-900">Top Seller</div>
                        <div className="text-sm text-neutral-600">Best performing artist this month</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-medium text-neutral-900">Community Favorite</div>
                        <div className="text-sm text-neutral-600">Most followed artist in category</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium text-neutral-900">Rising Star</div>
                        <div className="text-sm text-neutral-600">Fastest growing portfolio value</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Artist