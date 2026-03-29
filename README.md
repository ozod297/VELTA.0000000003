# 💊 PharmaVault

A clean, fast, scalable pharmaceutical web app built with **React + Vite + Tailwind CSS + DaisyUI**.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 🔐 Admin Access

- **Username:** `admin`
- **Password:** `pharma2024`

## ✨ Features

| Feature | Status |
|---|---|
| 🧭 Sticky Navbar + Hamburger Menu | ✅ |
| 🌙 Dark / Light Mode (system detect) | ✅ |
| 💊 Product Catalog with Cards | ✅ |
| 🔍 Real-time Search + Category Filter | ✅ |
| 🖼️ Image Upload (base64 preview) | ✅ |
| ❤️ Favorites System (localStorage) | ✅ |
| 🔐 Admin Login + Dashboard | ✅ |
| 📊 Stats: Total, Categories, Views | ✅ |
| 🧾 Export / Import JSON | ✅ |
| 🤖 AI Medicine Assistant (Claude API) | ✅ |
| 📱 Fully Responsive | ✅ |
| ⚡ Skeleton Loaders | ✅ |
| 🗂️ Product Detail Page | ✅ |

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        — Sticky, responsive, hamburger menu
│   ├── ProductCard.jsx   — Card with fav + delete + image
│   ├── ThemeToggle.jsx   — Dark/light toggle
│   └── SearchBar.jsx     — Real-time search input
├── pages/
│   ├── Home.jsx          — Landing page
│   ├── About.jsx         — Company description
│   ├── Products.jsx      — Product grid + filters + import/export
│   ├── ProductDetails.jsx— Full product info page
│   ├── Favorites.jsx     — Saved favorites
│   └── Admin.jsx         — Login + dashboard + CRUD + AI chat
├── context/
│   └── ThemeContext.jsx  — Theme state + localStorage
└── services/
    └── api.js            — localStorage-backed async API + auth + favorites
```

## 🎨 Design System

| Token | Value |
|---|---|
| Primary | `#00D4FF` |
| Secondary | `#0099CC` |
| Dark BG | `#0F172A` |
| Display Font | Syne |
| Body Font | DM Sans |
| Mono Font | JetBrains Mono |

## 📝 Notes

- **Data persistence:** Products are stored in `localStorage`. For production, replace `src/services/api.js` with real Axios calls to your backend.
- **AI Assistant:** Powered by Claude Sonnet via Anthropic API. The floating 💬 button appears on the Admin page.
- **Auth:** Basic token-based auth stored in `localStorage`. For production, use JWT with a real backend.
