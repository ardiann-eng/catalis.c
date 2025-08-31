import React, { useState, useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  TimeScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Chart } from 'react-chartjs-2'
import { mockTradingData } from '../data/mockData'
import { TrendingUp, TrendingDown, BarChart3, Activity } from 'lucide-react'

ChartJS.register(
  CategoryScale,
  LinearScale,
  TimeScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
)

const CandleChart = ({ artworkId }) => {
  const [tradingData, setTradingData] = useState(null)
  const [timeframe, setTimeframe] = useState('1D')
  const [chartType, setChartType] = useState('candlestick')
  const chartRef = useRef(null)

  useEffect(() => {
    // Simulate API call to get trading data
    const data = mockTradingData[artworkId]
    if (data) {
      setTradingData(data)
    }
  }, [artworkId])

  const timeframes = ['1H', '4H', '1D', '1W', '1M']
  const chartTypes = [
    { value: 'candlestick', label: 'Candlestick', icon: BarChart3 },
    { value: 'line', label: 'Line', icon: Activity }
  ]

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price)
  }

  const createCandlestickData = () => {
    if (!tradingData) return null

    const data = tradingData.priceHistory.map((item, index) => {
      const isGreen = item.close >= item.open
      return {
        x: index,
        y: [item.open, item.high, item.low, item.close],
        backgroundColor: isGreen ? '#10B981' : '#EF4444',
        borderColor: isGreen ? '#059669' : '#DC2626',
      }
    })

    return {
      labels: tradingData.priceHistory.map(item => 
        new Date(item.time).toLocaleDateString('id-ID', { month: 'short', day: 'numeric' })
      ),
      datasets: [
        {
          label: 'Price',
          data: data,
          backgroundColor: data.map(d => d.backgroundColor),
          borderColor: data.map(d => d.borderColor),
          borderWidth: 1,
        },
      ],
    }
  }

  const createLineData = () => {
    if (!tradingData) return null

    return {
      labels: tradingData.priceHistory.map(item => 
        new Date(item.time).toLocaleDateString('id-ID', { month: 'short', day: 'numeric' })
      ),
      datasets: [
        {
          label: 'Close Price',
          data: tradingData.priceHistory.map(item => item.close),
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4,
        },
      ],
    }
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        callbacks: {
          label: function(context) {
            if (chartType === 'candlestick') {
              const data = context.raw.y
              return [
                `Open: ${formatPrice(data[0])}`,
                `High: ${formatPrice(data[1])}`,
                `Low: ${formatPrice(data[2])}`,
                `Close: ${formatPrice(data[3])}`
              ]
            } else {
              return `Price: ${formatPrice(context.parsed.y)}`
            }
          }
        }
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        position: 'right',
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          callback: function(value) {
            return formatPrice(value)
          }
        }
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
  }

  const getCurrentPrice = () => {
    if (!tradingData || !tradingData.priceHistory.length) return 0
    const latest = tradingData.priceHistory[tradingData.priceHistory.length - 1]
    return latest.close
  }

  const getPriceChange = () => {
    if (!tradingData || tradingData.priceHistory.length < 2) return { amount: 0, percentage: 0 }
    
    const latest = tradingData.priceHistory[tradingData.priceHistory.length - 1]
    const previous = tradingData.priceHistory[tradingData.priceHistory.length - 2]
    
    const amount = latest.close - previous.close
    const percentage = (amount / previous.close) * 100
    
    return { amount, percentage }
  }

  const priceChange = getPriceChange()
  const isPositive = priceChange.amount >= 0

  if (!tradingData) {
    return (
      <div className="card p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-neutral-200 rounded mb-4"></div>
          <div className="h-64 bg-neutral-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h3 className="text-xl font-semibold text-neutral-900 mb-2">Price Chart</h3>
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold text-neutral-900">
              {formatPrice(getCurrentPrice())}
            </div>
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-sm font-medium ${
              isPositive 
                ? 'bg-green-100 text-green-700' 
                : 'bg-red-100 text-red-700'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>
                {isPositive ? '+' : ''}{formatPrice(priceChange.amount)} 
                ({isPositive ? '+' : ''}{priceChange.percentage.toFixed(2)}%)
              </span>
            </div>
          </div>
        </div>
        
        {/* Controls */}
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-4 sm:mt-0">
          {/* Chart Type */}
          <div className="flex bg-neutral-100 rounded-lg p-1">
            {chartTypes.map((type) => {
              const Icon = type.icon
              return (
                <button
                  key={type.value}
                  onClick={() => setChartType(type.value)}
                  className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    chartType === type.value
                      ? 'bg-white text-primary-600 shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{type.label}</span>
                </button>
              )
            })}
          </div>
          
          {/* Timeframe */}
          <div className="flex bg-neutral-100 rounded-lg p-1">
            {timeframes.map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  timeframe === tf
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Chart */}
      <div className="h-80">
        <Chart
          ref={chartRef}
          type={chartType === 'candlestick' ? 'bar' : 'line'}
          data={chartType === 'candlestick' ? createCandlestickData() : createLineData()}
          options={chartOptions}
        />
      </div>
      
      {/* Order Book Preview */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bids */}
        <div>
          <h4 className="text-sm font-semibold text-neutral-700 mb-3">Bids (Pembeli)</h4>
          <div className="space-y-2">
            {tradingData.orderBook.bids.slice(0, 5).map((bid, index) => (
              <div key={index} className="flex justify-between items-center py-1 px-2 bg-green-50 rounded">
                <span className="text-sm font-mono text-green-700">{formatPrice(bid.price)}</span>
                <span className="text-sm text-neutral-600">{bid.quantity}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Asks */}
        <div>
          <h4 className="text-sm font-semibold text-neutral-700 mb-3">Asks (Penjual)</h4>
          <div className="space-y-2">
            {tradingData.orderBook.asks.slice(0, 5).map((ask, index) => (
              <div key={index} className="flex justify-between items-center py-1 px-2 bg-red-50 rounded">
                <span className="text-sm font-mono text-red-700">{formatPrice(ask.price)}</span>
                <span className="text-sm text-neutral-600">{ask.quantity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CandleChart