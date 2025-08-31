# Catalis Creative - Platform Investasi Karya Seni Digital

Platform agency seni digital dengan sistem investasi dan trading karya seni yang inovatif.

## 🚀 Fitur Utama

- **Gallery Karya Seni**: Tampilan karya seni digital dengan sistem investasi
- **Trading Platform**: Real-time trading dengan candlestick chart
- **Investment Dashboard**: Portfolio management dan analytics
- **Artist Profiles**: Profil lengkap artist dengan portfolio
- **Color Extraction**: Ekstraksi palet warna otomatis dari karya
- **Responsive Design**: UI modern dengan Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **Charts**: Chart.js, React-ChartJS-2
- **Icons**: Lucide React
- **Color Processing**: ColorThief, Color-Convert

## 📦 Installation

1. **Install Node.js** (versi 16 atau lebih baru)
   - Download dari [nodejs.org](https://nodejs.org/)

2. **Clone dan Install Dependencies**
   ```bash
   cd "c:\New folder (2)"
   npm install
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Build untuk Production**
   ```bash
   npm run build
   ```

## 🌐 Deployment di Vercel

### Langkah-langkah Deployment:

1. **Push ke GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy di Vercel**
   - Buka [vercel.com](https://vercel.com)
   - Import project dari GitHub
   - Vercel akan otomatis detect Vite project

### Troubleshooting Deployment:

#### Error: "Command 'npm run build' exited with 1"

**Penyebab Umum:**
- Import path yang salah
- Missing dependencies
- Syntax errors
- Environment variables

**Solusi:**
1. **Periksa Import Paths**
   ```javascript
   // ❌ Salah
   import Artist from './pages/ArtistProfile'
   
   // ✅ Benar
   import Artist from './pages/Artist'
   ```

2. **Pastikan Semua Dependencies Terinstall**
   ```bash
   npm install
   ```

3. **Test Build Locally**
   ```bash
   npm run build
   npm run preview
   ```

4. **Periksa Console Errors**
   - Buka browser developer tools
   - Lihat error di console

#### Error: "Module not found"

**Solusi:**
- Pastikan file path menggunakan extension yang benar (.jsx)
- Periksa case sensitivity pada nama file
- Pastikan file benar-benar ada di lokasi yang dimaksud

#### Error: "Failed to resolve import"

**Solusi:**
- Periksa package.json untuk dependencies yang hilang
- Jalankan `npm install` untuk install ulang dependencies

## 📁 Struktur Project

```
catalis-creative/
├── public/
├── src/
│   ├── components/
│   │   ├── ArtworkCard.jsx
│   │   ├── CandleChart.jsx
│   │   ├── ColorPalette.jsx
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── data/
│   │   └── mockData.js
│   ├── pages/
│   │   ├── Artist.jsx
│   │   ├── ArtworkDetail.jsx
│   │   ├── Home.jsx
│   │   ├── Investment.jsx
│   │   └── Trading.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── vercel.json
```

## 🔧 Konfigurasi

### Vercel Configuration (`vercel.json`)
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### Vite Configuration (`vite.config.js`)
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
```

## 🎨 Customization

### Tailwind Colors
Edit `tailwind.config.js` untuk mengubah color palette:

```javascript
colors: {
  primary: {
    50: '#eff6ff',
    // ... custom colors
  }
}
```

### Mock Data
Edit `src/data/mockData.js` untuk mengubah data sample.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build untuk production
- `npm run preview` - Preview build hasil
- `npm run lint` - Run ESLint

## 🐛 Common Issues

1. **Node.js tidak terinstall**: Install dari nodejs.org
2. **Port 3000 sudah digunakan**: Ubah port di vite.config.js
3. **Build error**: Periksa console untuk error details
4. **Routing tidak bekerja**: Pastikan vercel.json sudah benar

## 📞 Support

Jika mengalami masalah deployment:
1. Periksa Vercel build logs
2. Test build locally dengan `npm run build`
3. Pastikan semua import paths sudah benar
4. Periksa dependencies di package.json

---

**Catalis Creative Team** - Platform Investasi Karya Seni Digital