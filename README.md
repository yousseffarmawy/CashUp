# CashUp – Real-Time ATM Intelligence Platform

A professional SaaS startup website for CashUp, an intelligent ATM discovery platform for Egypt. Built with React, Vite, Tailwind CSS, and Framer Motion.

## 🚀 Features

### 🎥 Cinematic Intro Splash Screen
- Full-screen loader with neon gradient background
- Animated logo with scale, fade, and shine effects
- Particle animations and smooth transitions
- 3-second splash duration with cursor glow

### 🏠 Ultra Modern Home Page
- Hero section with animated typography
- Glass-morphism feature cards with 3D hover effects
- Real-time stats section with animated counters
- Scroll reveal animations throughout
- CTA buttons with neon glow effects

### 🗺️ Advanced ATM Search Page
- Interactive map visualization with SVG rendering
- Real-time ATM status and cash level tracking
- Dynamic filter panel (bank, status, cash level)
- User location detection
- Detail cards with distance calculations
- Smooth animations and transitions

### 🔐 Futuristic Login Page
- Split-screen layout with gradient art
- Animated input fields with glow effects
- Demo credentials support
- Form validation with smooth feedback
- Glass-morphism design

### 💳 Premium Subscription Page
- Pricing toggle (Monthly/Yearly)
- Animated price cards with neon borders
- Feature comparison table
- FAQ section with expandable items
- Responsive grid layout

### 💰 Cinematic Payment Screen
- 3D-style payment card preview
- Live card validation
- Animated gradient button
- Success animation with confetti
- Order summary with neon glow

### 🧠 Admin Dashboard
- Dark SaaS layout with sidebar navigation
- KPI cards with real-time stats
- Editable ATM status table
- Animated graphs with Recharts
- Performance metrics display
- Responsive design with collapsible sidebar

### 📄 Comprehensive About Page
- Problem-Solution-Impact narrative
- Timeline of company vision
- Core values section
- Impact statistics with animations
- Smart city vision statement

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.3.1
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11.0
- **Routing**: React Router 7.0
- **Charts**: Recharts 2.10
- **Language**: JavaScript (ES6+)

## 📁 Project Structure

```
src/
├── components/
│   ├── SplashScreen.jsx        # Intro animation
│   ├── Navigation.jsx           # Header navigation
│   ├── CursorGlow.jsx          # Custom cursor effect
│   ├── ScrollProgress.jsx      # Progress bar
│   ├── ParticleBackground.jsx  # Floating particles
│   ├── GlassMorphism.jsx       # Glass card component
│   └── TextGradient.jsx        # Gradient text component
├── pages/
│   ├── Home.jsx                # Home page
│   ├── ATMSearch.jsx           # ATM search with map
│   ├── Login.jsx               # Login page
│   ├── Subscription.jsx        # Pricing page
│   ├── Payment.jsx             # Payment screen
│   ├── Dashboard.jsx           # Admin dashboard
│   ├── About.jsx               # About page
│   └── NotFound.jsx            # 404 page
├── layouts/
│   └── MainLayout.jsx          # Standard page layout
├── context/
│   └── AuthContext.jsx         # Auth state management
├── services/
│   └── mapService.js           # Google Maps API service
├── hooks/
│   └── useAuth.js              # Custom auth hook
├── App.jsx                     # Main app component
├── main.jsx                    # Entry point
└── index.css                   # Global Tailwind styles
```

## 🎨 Design System

### Colors
- **Primary**: Emerald Green (#10b981)
- **Background**: Pure Black
- **Accents**: Neon green gradients
- **Text**: White / Gray shades

### animations
- Neon glow pulse effects
- Smooth fade/slide transitions
- Hover scale transformations
- Particle floating effects
- Shimmer sweep effects
- Confetti animations

### Shadows
- `shadow-neon-glow`: 0 0 40px rgba(16, 185, 129, 0.8)
- `shadow-neon-glow-lg`: 0 0 60px rgba(16, 185, 129, 0.6)
- `shadow-neon-glow-sm`: 0 0 20px rgba(16, 185, 129, 0.5)

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server

The application runs on `http://localhost:5173/`

### Demo Credentials

Login page supports demo mode:
- **Email**: demo@cashup.com
- **Password**: demo1234

## 🔧 Customization

### Adding New Pages

1. Create a new file in `src/pages/`
2. Import and add route in `App.jsx`
3. Use `MainLayout` for consistent styling

### Modifying Colors

Edit `tailwind.config.js` to change the neon color scheme:

```js
colors: {
  emerald: {
    neon: '#10b981', // Change this
  }
}
```

### Adjusting Animations

Update animation durations in:
- `tailwind.config.js` - Global animations
- Component files - Specific Framer Motion props
- `index.css` - Custom CSS animations

### API Integration

The `services/mapService.js` file provides mock implementations. Replace with real API calls:

```js
export const searchNearbyATMs = async (lat, lng) => {
  const response = await fetch(`/api/atms?lat=${lat}&lng=${lng}`)
  return response.json()
}
```

## 📊 Features by Page

### Home Page Features
- Hero section with gradient text
- Animated counter statistics
- Feature cards with hover effects
- Call-to-action sections
- Responsive mobile design

### ATM Search Features
- SVG-based map visualization
- Real-time ATM filtering
- Distance-based sorting
- Status indicators (Operational/Low Cash/Maintenance)
- Quick detail cards

### Authentication
- Mock authentication with context API
- Session management
- Protected routes (Dashboard)
- User profile context

### Dashboard
- Real-time KPI cards
- Area charts with Recharts
- Status table with animations
- Editable ATM records
- Responsive sidebar navigation

## 🎯 Performance Optimizations

- Code splitting with React Router
- Lazy image loading
- CSS animations using GPU acceleration
- Optimized Framer Motion animations
- Efficient re-renders with proper memoization

## 🔐 Security Notes

- **Demo Mode**: This is a demo application. No real payments are processed.
- **Authentication**: Mock authentication only. Implement real auth in production.
- **API Keys**: Google Maps API key should be added for production (currently using mock maps)
- **Data**: All data is mock/simulated for demonstration purposes.

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🌟 Special Effects

### Cursor Glow
Custom cursor with emerald glow effect that follows mouse movement.

### Scroll Progress
Top progress bar shows page scroll position with neon gradient.

### Particle Background
Floating particles that animate continuously on every page.

### Neon Borders
Glass-morphism cards with glowing emerald borders.

### Shine Sweep
Text shimmer effect on buttons and important elements.

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

### Deployment Options

- **Vercel**: `npm install -g vercel && vercel`
- **Netlify**: Drag and drop `dist/` folder
- **GitHub Pages**: Configure in Vite `vite.config.js`

## 🤝 Contributing

This is a demo SaaS website. Customization guidelines:

1. Keep the neon emerald color scheme
2. Maintain glass-morphism design patterns
3. Use Framer Motion for animations
4. Follow the existing file structure
5. Use Tailwind CSS for responsive design

## 📄 License

This project is provided as-is for demonstration purposes.

## 🙋 Support

For customization inquiries or modifications, understand that this is a complete, self-contained SaaS website template.

---

**Built with ❤️ for CashUp - Real-Time ATM Intelligence Platform**

## Database Integration (Supabase)

This project now supports a real database connection using Supabase.

### 1) Environment Variables

Create a `.env` file in the project root:

```bash
VITE_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

You can copy from `.env.example`.

### 2) Create the `atms` table

Run the SQL in `supabase/schema.sql` from your Supabase SQL Editor.

### 3) Run the app

```bash
npm install
npm run dev
```

### Notes

- `src/services/mapService.js` now fetches ATM data from Supabase.
- `src/pages/ATMSearch.jsx` now uses real Google Maps markers and directions.
- Enable **Maps JavaScript API** in your Google Cloud project for the map to load.
- If env vars are missing or Supabase is unreachable, the app automatically falls back to mock ATM data.
