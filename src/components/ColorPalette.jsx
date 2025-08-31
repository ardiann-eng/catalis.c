import React, { useState } from 'react'
import { Copy, Check, Palette } from 'lucide-react'

const ColorPalette = ({ colors }) => {
  const [copiedColor, setCopiedColor] = useState(null)

  const copyToClipboard = async (color) => {
    try {
      await navigator.clipboard.writeText(color)
      setCopiedColor(color)
      setTimeout(() => setCopiedColor(null), 2000)
    } catch (err) {
      console.error('Failed to copy color:', err)
    }
  }

  const getContrastColor = (hexColor) => {
    // Remove # if present
    const hex = hexColor.replace('#', '')
    
    // Convert to RGB
    const r = parseInt(hex.substr(0, 2), 16)
    const g = parseInt(hex.substr(2, 2), 16)
    const b = parseInt(hex.substr(4, 2), 16)
    
    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
    
    return luminance > 0.5 ? '#000000' : '#FFFFFF'
  }

  const getColorName = (hexColor) => {
    // Simple color name mapping - in real app, you might use a color naming library
    const colorNames = {
      '#FF6B6B': 'Coral Red',
      '#4ECDC4': 'Turquoise',
      '#45B7D1': 'Sky Blue',
      '#96CEB4': 'Mint Green',
      '#FFEAA7': 'Cream Yellow',
      '#FF0080': 'Hot Pink',
      '#00FFFF': 'Cyan',
      '#8000FF': 'Purple',
      '#FF8000': 'Orange',
      '#0080FF': 'Blue',
      '#2ECC71': 'Emerald',
      '#3498DB': 'Dodger Blue',
      '#9B59B6': 'Amethyst',
      '#F39C12': 'Orange',
      '#E74C3C': 'Alizarin'
    }
    
    return colorNames[hexColor] || 'Custom Color'
  }

  return (
    <div className="card p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Palette className="w-5 h-5 text-primary-600" />
        <h3 className="text-lg font-semibold text-neutral-900">Palet Warna</h3>
      </div>
      
      <div className="grid grid-cols-5 gap-3">
        {colors.map((color, index) => (
          <div key={index} className="group">
            <button
              onClick={() => copyToClipboard(color)}
              className="w-full aspect-square rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 relative overflow-hidden"
              style={{ backgroundColor: color }}
              title={`${getColorName(color)} - ${color}`}
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {copiedColor === color ? (
                    <Check 
                      className="w-5 h-5" 
                      style={{ color: getContrastColor(color) }}
                    />
                  ) : (
                    <Copy 
                      className="w-5 h-5" 
                      style={{ color: getContrastColor(color) }}
                    />
                  )}
                </div>
              </div>
            </button>
            
            {/* Color info */}
            <div className="mt-2 text-center">
              <div className="text-xs font-mono text-neutral-600">{color}</div>
              <div className="text-xs text-neutral-500 truncate">
                {getColorName(color)}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Color harmony info */}
      <div className="mt-6 p-4 bg-neutral-50 rounded-lg">
        <h4 className="text-sm font-semibold text-neutral-700 mb-2">Analisis Warna</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-neutral-600">
          <div>
            <span className="font-medium">Dominan:</span> {getColorName(colors[0])}
          </div>
          <div>
            <span className="font-medium">Aksen:</span> {getColorName(colors[1])}
          </div>
          <div>
            <span className="font-medium">Harmoni:</span> Komplementer
          </div>
          <div>
            <span className="font-medium">Mood:</span> Energik & Modern
          </div>
        </div>
      </div>
      
      {/* Usage suggestions */}
      <div className="mt-4 p-4 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg">
        <h4 className="text-sm font-semibold text-neutral-700 mb-2">Saran Penggunaan</h4>
        <div className="text-sm text-neutral-600 space-y-1">
          <div>• Cocok untuk desain modern dan futuristik</div>
          <div>• Ideal untuk brand teknologi dan kreatif</div>
          <div>• Kombinasi warna yang eye-catching untuk UI/UX</div>
        </div>
      </div>
      
      {copiedColor && (
        <div className="mt-4 p-3 bg-green-100 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <Check className="w-4 h-4 text-green-600" />
            <span className="text-sm text-green-700">
              Warna {copiedColor} berhasil disalin!
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default ColorPalette