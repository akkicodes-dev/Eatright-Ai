# 🥗 EatRight AI — India's Smartest Food Intelligence

> A premium, AI-powered food intelligence web app with glassmorphism UI, built with **Next.js 14 + FastAPI + Gemini 1.5 Flash**.

![Status](https://img.shields.io/badge/Status-In%20Progress-yellow)
![Frontend](https://img.shields.io/badge/Frontend-Next.js%2014-black)
![Backend](https://img.shields.io/badge/Backend-FastAPI-009688)
![AI](https://img.shields.io/badge/AI-Gemini%201.5%20Flash-4285F4)
![Deploy](https://img.shields.io/badge/Deploy-Google%20Cloud%20Run-4285F4)

---

## 🎨 Design

- **Aesthetic**: Luxury Organic Glassmorphism
- **Colors**: Deep green gradients (`#0a2e1a → #1a5c35`) with emerald accents
- **Fonts**: Playfair Display (headings) + Inter (body)
- **Effects**: Frosted glass cards, particle canvas background, micro-interactions
- **Theme**: Dark mode default with light mode toggle
- **Responsive**: Mobile-first, fully responsive

---

## ⚡ Three Core Features

| Feature | Description |
|---------|-------------|
| 🍳 **Fridge-to-Meal** | Enter ingredients → AI generates Indian recipes with nutrition rings, step-by-step instructions |
| 🍽️ **Smart Order Guide** | Enter restaurant + craving → AI ranks dishes by health score (Green/Yellow/Red) |
| 🔥 **Diet Streak Tracker** | GitHub-style heatmap, weekly radial chart, streak counter, AI diet insights |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14 (App Router), TypeScript |
| **Styling** | Tailwind CSS v3, Custom CSS Design System |
| **Animations** | Framer Motion, Pure CSS animations |
| **Charts** | Recharts (installed), Custom SVG (nutrition rings, radial chart) |
| **Backend** | FastAPI (Python) |
| **AI** | Google Gemini 1.5 Flash via `google-generativeai` SDK |
| **State** | localStorage (diet streak data) |
| **Notifications** | Sonner (toast) |
| **Deploy Target** | Google Cloud Run (Docker) |

---

## 📁 Project Structure

```
eatright-ai/
├── 📂 src/                          # Next.js Frontend
│   ├── 📂 app/
│   │   ├── globals.css              ✅ Full design system (glassmorphism, animations, tokens)
│   │   ├── layout.tsx               ✅ Root layout (fonts, theme, navbar, toasts)
│   │   ├── page.tsx                 ✅ Landing page (particles, features, how-it-works)
│   │   ├── 📂 fridge-to-meal/
│   │   │   └── page.tsx             ✅ Ingredient chips, nutrition rings, recipe steps
│   │   ├── 📂 smart-order/
│   │   │   └── page.tsx             ✅ Restaurant input, health score bars, dish ranking
│   │   └── 📂 diet-streak/
│   │       └── page.tsx             ✅ Heatmap, radial chart, streak counter, meal log
│   ├── 📂 components/
│   │   ├── 📂 layout/
│   │   │   ├── Navbar.tsx           ✅ Glass navbar with active indicator + mobile menu
│   │   │   └── ParticleHero.tsx     ✅ Canvas particle background
│   │   └── 📂 shared/
│   │       └── ThemeProvider.tsx     ✅ Dark/light theme context + toggle
│   └── 📂 lib/
│       └── utils.ts                 ✅ API client, health colors, date helpers
│
├── 📂 backend/                      # FastAPI Backend
│   ├── main.py                      ✅ FastAPI app with CORS + routers
│   ├── .env                         ✅ GEMINI_API_KEY placeholder
│   ├── requirements.txt             ✅ Python dependencies
│   ├── 📂 models/
│   │   └── schemas.py               ✅ Pydantic request/response models
│   ├── 📂 routers/
│   │   ├── meals.py                 ✅ POST /api/meals/generate
│   │   ├── orders.py                ✅ POST /api/orders/analyze
│   │   └── insights.py              ✅ POST /api/insights/analyze
│   └── 📂 services/
│       └── gemini_service.py        ✅ Gemini AI prompts + JSON parsing
│
├── tailwind.config.ts               ✅ Extended with design tokens + animations
├── postcss.config.mjs               ✅ PostCSS for Tailwind
├── tsconfig.json                    ✅ TypeScript config
├── package.json                     ✅ Dependencies installed
└── next.config.mjs                  ✅ Next.js config
```

---

## ✅ COMPLETED WORK (What's Done)

### Frontend — 100% Core Built
1. **Design System** (`globals.css`) — Complete glassmorphism design system with:
   - CSS variables for deep green palette (dark + light mode)
   - Glass card styles with backdrop-blur
   - Custom scrollbar, skeleton loaders, spinner
   - Button micro-interactions (scale, glow, ripple)
   - Chip/tag styles, glass input styles
   - Health score color coding (green/yellow/red)
   - Nutrition ring SVG styles
   - Heatmap cell styles
   - Section title gradient text
   - Gradient mesh background

2. **Tailwind Config** — Extended with:
   - Full `deep-green` color palette (50-950)
   - Glass colors with transparency
   - Accent colors
   - Display + body font families
   - 12 custom animations (fadeIn, fadeUp, scaleIn, glowPulse, float, shimmer, ripple, streakFire, ringFill, heatmapPop, particle, etc.)
   - Custom box shadows (glass, glow)

3. **Root Layout** — Google Fonts (Inter + Playfair Display), ThemeProvider, gradient mesh bg, Navbar, Sonner toasts

4. **Navbar** — Glassmorphic fixed nav with:
   - Framer Motion `layoutId` animated active indicator
   - Theme toggle (dark/light)
   - Mobile hamburger menu with AnimatePresence

5. **Particle Hero** — Canvas-based particle system with:
   - Dynamic particle count based on viewport
   - Connection lines between nearby particles
   - Green hue range, smooth animation loop

6. **Landing Page** — Full premium page with:
   - Particle background hero
   - Staggered text animations
   - "Powered by Gemini AI" badge
   - 3 feature cards with hover effects
   - Stats section
   - "How It Works" 3-step section
   - Footer

7. **Fridge-to-Meal Page** — Complete feature:
   - Chip/tag ingredient input with keyboard support
   - Quick-add ingredient buttons
   - Generate button with loading spinner
   - Skeleton loaders during loading
   - Meal tab switcher (multi-result)
   - Nutrition rings (SVG circular progress)
   - Step-by-step recipe with progress bar
   - Active step highlighting
   - Chef's tip section

8. **Smart Order Guide Page** — Complete feature:
   - Restaurant + craving inputs
   - Popular restaurant/craving quick-fill buttons
   - Loading skeletons
   - Color-coded legend (Green/Yellow/Red)
   - Dish cards ranked by health score
   - Health score animated bars
   - Pros/cons lists
   - AI recommendation per dish

9. **Diet Streak Page** — Complete feature:
   - GitHub-style heatmap calendar (365 days)
   - Weekly radial chart (animated SVG)
   - Streak counter with fire emoji pulsing animation
   - Total days logged stat
   - Meal logging with localStorage persistence
   - Quick-add meal buttons
   - Meal list with remove
   - AI insight section with loading/empty states
   - Insight display (tip, trend, encouragement)

10. **Theme System** — Dark/light toggle persisted to localStorage

### Backend — 100% Core Built
1. **FastAPI app** with CORS middleware (allows localhost:3000 + Cloud Run domains)
2. **3 API routes** — meals, orders, insights
3. **Pydantic schemas** — Full validation for all request/response types
4. **Gemini service** — Structured prompts for all 3 features with JSON parsing + error handling

---

## ❌ REMAINING WORK (What's NOT Done)

### Critical (Must Do Before Running)
| # | Task | Details |
|---|------|---------|
| 1 | **`__init__.py` files** | Create empty `backend/models/__init__.py`, `backend/routers/__init__.py`, `backend/services/__init__.py` |
| 2 | **Frontend `.env.local`** | Create `src/.env.local` or root `.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:8000` |
| 3 | **Install `clsx`** | Run `npm install clsx` in the frontend — used in `utils.ts` |
| 4 | **Set Gemini API Key** | Replace `your_gemini_api_key_here` in `backend/.env` with actual key |
| 5 | **Install Python deps** | Run `pip install -r backend/requirements.txt` |

### Polish & Enhancements (Nice to Have)
| # | Task | Details |
|---|------|---------|
| 6 | **Error Boundaries** | Add `error.tsx` and `loading.tsx` files for each route |
| 7 | **Not Found Page** | Add `not-found.tsx` for 404 handling |
| 8 | **SEO Metadata** | Add `generateMetadata` to each feature page |
| 9 | **Favicon** | Replace default Next.js favicon with custom food-themed icon |
| 10 | **OG Images** | Add Open Graph images for social sharing |

### Deployment (Cloud Run)
| # | Task | Details |
|---|------|---------|
| 11 | **Frontend Dockerfile** | Create `Dockerfile` for Next.js (multi-stage build) |
| 12 | **Backend Dockerfile** | Create `Dockerfile` for FastAPI |
| 13 | **docker-compose.yml** | Create compose file for local development |
| 14 | **Cloud Run deploy scripts** | `gcloud run deploy` commands for both services |
| 15 | **Environment variables** | Set `GEMINI_API_KEY` and `NEXT_PUBLIC_API_URL` in Cloud Run |
| 16 | **CORS update** | Update `main.py` CORS with actual Cloud Run frontend URL |

---

## 🚀 How to Run (After Completing Critical Tasks)

### Frontend
```bash
cd eatright-ai
npm install clsx          # Missing dependency
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
npm run dev               # Starts on http://localhost:3000
```

### Backend
```bash
cd eatright-ai/backend

# Create __init__.py files
touch models/__init__.py routers/__init__.py services/__init__.py

# Install dependencies
pip install -r requirements.txt

# Set your Gemini API key in .env
# GEMINI_API_KEY=your_actual_key

uvicorn main:app --reload --port 8000
```

---

## 🐳 Cloud Run Deployment (TODO)

### Backend Dockerfile (to create)
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]
```

### Frontend Dockerfile (to create)
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

### Deploy Commands (after Dockerfiles are created)
```bash
# Backend
gcloud run deploy eatright-backend \
  --source ./backend \
  --set-env-vars GEMINI_API_KEY=your_key \
  --allow-unauthenticated

# Frontend
gcloud run deploy eatright-frontend \
  --source . \
  --set-env-vars NEXT_PUBLIC_API_URL=https://eatright-backend-xxxxx.run.app \
  --allow-unauthenticated
```

---

## 📊 API Endpoints

| Method | Endpoint | Request Body | Response |
|--------|----------|-------------|----------|
| `GET` | `/` | — | API info |
| `GET` | `/health` | — | Health check |
| `POST` | `/api/meals/generate` | `{ "ingredients": ["rice", "tomato"] }` | `{ "meals": [...] }` |
| `POST` | `/api/orders/analyze` | `{ "restaurant": "McDonald's", "craving": "something spicy" }` | `{ "dishes": [...] }` |
| `POST` | `/api/insights/analyze` | `{ "foodLog": [{ "date": "2026-04-07", "meals": ["Dal Rice"], "score": 3 }] }` | `{ "tip": "...", "weeklyScore": 72, "trend": "...", "encouragement": "..." }` |

---

## 📝 Design Decisions

1. **Tailwind v3** (not v4) for mature ecosystem compatibility
2. **localStorage** for diet streak data — no database needed for MVP
3. **Pure CSS animations** instead of Lottie — no external JSON dependencies
4. **Framer Motion** for page-level animations (stagger, enter/exit, layout)
5. **SVG-based** nutrition rings and radial charts — no chart library overhead
6. **All components are self-contained** in their feature pages for simplicity

---

## 📜 License

MIT
