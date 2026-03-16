# 💍 Level Up: Eternal Quest — Wedding RPG Invitation

A fully-featured, interactive wedding invitation website built with a **Pixel Art / 8-bit RPG** theme. The wedding of **Lê Thị Hạnh** (White Mage) and **Nguyễn Văn Minh** (Knight) is presented as an epic RPG adventure.

---

## Features

- **Hero Section** — Full-screen RPG character showcase with HP bars, stats, and animated sprites
- **Quest Task Banner** — Personalized quest popup via URL parameter (`?to=GuestName`)
- **Love Story Timeline** — Achievement-style milestone cards with XP rewards and rarity ratings
- **Character Messages** — Typing animation love messages from bride and groom
- **Countdown Timer** — Real-time pixel countdown to the wedding date (updates every second)
- **Photo Album** — 20-photo grid gallery with custom lightbox and thumbnail navigation
- **Wedding Info** — RPG-styled venue info, dress code "Guild Rules", pixel map, RSVP
- **Guest Book** — Add wishes with avatar class selection, stored in local state
- **Mini Game** — "Hứng Hoa Cưới" — a fully playable flower-catching game with keyboard + touch support
- **Music Player** — Fixed BGM player with play/pause, volume control, and equalizer animation
- **Floating Elements** — CSS-animated hearts and stars in the background
- **l'amour Ad** — Elegant sponsor section with social media links
- **Footer** — Game credits style footer

---

## Tech Stack

| Technology | Version |
|---|---|
| Next.js | 15+ |
| React | 19+ |
| TypeScript | 5+ |
| Tailwind CSS | v4 |
| Framer Motion | 12+ |
| React Icons | 5+ |

---

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
cd /Users/dubi/spartan/projects/wedding-rpg
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## URL Parameters

### Guest Personalization

Add the `?to=` parameter to the URL to show a personalized quest popup for a specific guest:

```
http://localhost:3000/?to=Nguyễn+Văn+An
http://localhost:3000/?to=TênKháchMời
```

This displays a themed RPG quest card addressed to the guest by name, complete with:
- Mission description
- Rewards (memories + buffet)
- EXP and Gold values
- Accept Quest button

If no `?to=` parameter is provided, a generic welcome message is shown instead.

---

## Project Structure

```
wedding-rpg/
├── public/
│   ├── images/          # 20 wedding photos (1.webp to 20.webp)
│   └── sound/
│       └── sound.mp3    # Background music
├── src/
│   ├── app/
│   │   ├── globals.css  # Tailwind v4 + pixel art CSS variables & animations
│   │   ├── layout.tsx   # Root layout with SEO meta tags & Google Fonts
│   │   ├── page.tsx     # Main page assembling all sections
│   │   └── PageContent.tsx  # Client component for useSearchParams
│   ├── components/
│   │   ├── HeroSection.tsx        # Full-screen RPG hero with characters
│   │   ├── QuestTaskBanner.tsx    # Personalized quest popup
│   │   ├── LoveStoryTimeline.tsx  # Achievement milestone timeline
│   │   ├── BrideGroomMessage.tsx  # Typewriter love messages
│   │   ├── CountdownSection.tsx   # Real-time countdown clock
│   │   ├── PhotoAlbum.tsx         # Photo grid + lightbox
│   │   ├── WeddingInfo.tsx        # Venue info + dress code + map
│   │   ├── GuestBook.tsx          # Wish form + wish list
│   │   ├── MiniGame.tsx           # Flower-catching game
│   │   ├── MusicPlayer.tsx        # Fixed BGM player
│   │   ├── FloatingElements.tsx   # CSS animated background particles
│   │   ├── LamourAd.tsx           # Sponsor section
│   │   └── Footer.tsx             # Game credits footer
│   └── data/
│       └── mockData.ts  # All wedding data constants
├── package.json
├── next.config.ts
├── tsconfig.json
└── postcss.config.mjs
```

---

## Wedding Data

All wedding information is stored in `src/data/mockData.ts`:

- **Bride**: Lê Thị Hạnh — Class: White Mage, LV.MAX
- **Groom**: Nguyễn Văn Minh — Class: Knight, LV.MAX
- **Date**: 15/06/2025 at 11:00 AM
- **Venue**: Trung tâm Tiệc cưới Diamond Palace, 123 Đường Nguyễn Huệ, Q.1, TP.HCM

---

## Pixel Art Design System

| Variable | Value | Usage |
|---|---|---|
| `--pixel-gold` | `#FFD700` | Borders, titles, accents |
| `--pixel-purple` | `#6B21A8` | Backgrounds, l'amour brand |
| `--pixel-dark` | `#0D0D1A` | Page background |
| `--pixel-red` | `#FF4444` | Warnings, missed items |
| `--pixel-green` | `#00FF7F` | HP bars, success states |
| `--pixel-blue` | `#4169E1` | Groom theme |
| `--pixel-pink` | `#FF69B4` | Bride theme |
| `--pixel-cream` | `#FFF8DC` | Body text |

Font: **Press Start 2P** (Google Fonts) for all pixel-styled text.

---

## Mini Game Controls

| Control | Action |
|---|---|
| ← / A | Move basket left |
| → / D | Move basket right |
| Mouse | Move basket (follow cursor) |
| Touch | Move basket (touch drag) |

---

## Credits

- Created for: Lê Thị Hạnh & Nguyễn Văn Minh
- Published by: [l'amour](https://www.lamour.com.vn)
- Built with Next.js 15, React 19, TypeScript, Tailwind CSS v4
