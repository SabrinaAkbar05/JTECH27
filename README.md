# JTECH'27 | Annual Women-Led Tech Showcase
### Department of Computer Science & Software Engineering, Jinnah University for Women (JUW), Karachi

Welcome to the official repository of **JTECH'27**, Pakistan's premier women-led annual technology showcase, hackathon, and final-year capstone project exposition.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18.0.0 or later (v20+ / v22+ recommended)
- **npm**: 9.0.0 or later

### 1. Installation
Navigate into the project root directory and install dependencies:
```bash
npm install
```

### 2. Start Local Development Server
Launch the Vite hot-reloading development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### 3. Production Build
Generate an optimized, minified production build:
```bash
npm run build
```
To preview the production bundle locally:
```bash
npm run preview
```

---

## 📁 Project Directory Structure

```text
jtech27/
├── index.html                 # App root with Google Fonts (Orbitron, Inter, JetBrains Mono)
├── tailwind.config.js         # Theme colors (#0b0b1a, amber #fca311, purple, teal, glow shadows)
├── postcss.config.js          # PostCSS processing
├── package.json               # Dependencies and build scripts
└── src/
    ├── main.jsx               # Application entrypoint
    ├── App.jsx                # Layout orchestrator (sticky header, 7 sections, modals, top scroll)
    ├── index.css              # Cyber-theme utilities, scanlines, glassmorphism, scrollbars
    ├── assets/                # Event identity & sponsor assets
    │   ├── juw-seal.png       # Jinnah University for Women official seal
    │   ├── jtech-logo.png     # Official JTECH logo ("Inspiring Women in Technology")
    │   ├── csse-logo.png      # Dept. of Computer Science & Software Engineering 3D badge
    │   └── sponsors/          # High-resolution sponsor card images (16 partners)
    ├── components/
    │   ├── Header.jsx         # Sticky blur nav, JUW & JTECH circular badges, mobile drawer
    │   ├── Hero.jsx           # Glitch title, typing tagline, countdown, CTAs, 3D CS&SE badge
    │   ├── Countdown.jsx      # Live Days / Hours / Mins / Secs countdown with pulsing flips
    │   ├── Team.jsx           # Member cards, filter tabs (Faculty vs Executive), social icons
    │   ├── Sponsors.jsx       # 16-card logo wall (2-col mobile, 4-col desktop), continuous marquee
    │   ├── SponsorshipModal.jsx # Accessible form modal, validation, confetti, Formspree connector
    │   ├── Gallery.jsx        # Masonry grid with category filter chips, hover zoom
    │   ├── Lightbox.jsx       # Full-screen modal with next/prev, touch swipe, Esc key
    │   ├── Projects.jsx       # FYP project showcase with tech stack filter
    │   ├── ProjectCard.jsx    # Card with supervisor, team, tech pills, website & Play Store buttons
    │   ├── Testimonials.jsx   # Auto-play swipeable carousel with pause-on-hover & indicators
    │   ├── Academia.jsx       # Partner university and academic guest cards strip
    │   ├── Footer.jsx         # Newsletter subscription, email/phone/address, social links
    │   ├── ScrollToTop.jsx    # Floating button with dynamic SVG circular progress ring
    │   ├── ParticlesBackground.jsx # Neural-network interactive starfield canvas background
    │   └── SocialIcons.jsx    # High-precision SVG social vectors (LinkedIn, GitHub, X, etc.)
    └── data/                  # Single source of truth for all editable content
        ├── event.js           # Target date, contact numbers, email, address, Formspree endpoint
        ├── team.js            # Faculty advisors, patrons, and student executive leadership
        ├── sponsors.js        # 16 corporate partners, logo paths, tiers, benefits
        ├── gallery.js         # Event photos, categories, thumbnails, descriptions
        ├── projects.js        # FYP projects, supervisors, student teams, tech stacks, URLs
        └── testimonials.js    # Industry quotes, speaker bios, partner university consortium
```

---

## ✏️ How to Customize Content (Zero Component Edits Required)

All text, dates, members, photos, and links are decoupled into modular files inside `src/data/`:

### 1. Changing the Event Date & Contact Info
Open [`src/data/event.js`](file:///C:/Users/Dell/.gemini/antigravity/scratch/jtech27/src/data/event.js):
```javascript
export const eventData = {
  title: "JTECH'27",
  targetDate: "2027-02-25T09:00:00+05:00", // ISO-8601 target countdown date
  displayDate: "February 25 - 26, 2027",
  registrationUrl: "https://forms.gle/your-registration-link",
  contact: {
    email: "info@juw.edu.pk",
    phone: "(021) 36620857",
    address: "5C, Block 5 Nazimabad, Karachi, Pakistan",
  }
};
```

### 2. Connecting the Sponsorship Form (Backend / Formspree)
Open [`src/data/event.js`](file:///C:/Users/Dell/.gemini/antigravity/scratch/jtech27/src/data/event.js):
```javascript
// Replace this placeholder with your live Formspree endpoint or custom webhook:
sponsorshipEndpoint: "https://formspree.io/f/mqkvojql",
```
When submitted, the modal in [`src/components/SponsorshipModal.jsx`](file:///C:/Users/Dell/.gemini/antigravity/scratch/jtech27/src/components/SponsorshipModal.jsx) sends a standard `POST` JSON payload:
- `organizationName`
- `contactPerson`
- `email`
- `phone`
- `tier` (Platinum / Gold / Silver / Community Partner / Other)
- `message`
- `submittedAt`

### 3. Editing the Team (Faculty & Student Executives)
Open [`src/data/team.js`](file:///C:/Users/Dell/.gemini/antigravity/scratch/jtech27/src/data/team.js):
- Add, remove, or modify members.
- Each member supports: `name`, `role`, `category` (`"Faculty & Advisors"` or `"Executive Team"`), `department`, `bio`, `image`, and `social` (`linkedin`, `github`, `email`).

### 4. Updating Sponsors & Logos
Open [`src/data/sponsors.js`](file:///C:/Users/Dell/.gemini/antigravity/scratch/jtech27/src/data/sponsors.js):
- Add images to `src/assets/sponsors/` and import them in `sponsors.js`.
- Each sponsor item accepts `name`, `tier`, `subtitle`, `logo`, and `website`.
- If an image is missing, the card automatically falls back gracefully to a clean typography mark.

### 5. Adding Gallery Photos
Open [`src/data/gallery.js`](file:///C:/Users/Dell/.gemini/antigravity/scratch/jtech27/src/data/gallery.js):
- Add photo URLs (local in `src/assets/` or remote URLs).
- Assign categories (`"Hackathon"`, `"Project Expo"`, `"Keynotes"`, `"Awards"`, `"Workshops"`).
- Clicking any image opens the responsive full-screen lightbox with keyboard & swipe navigation.

### 6. Managing Projects & Technology Highlights
Open [`src/data/projects.js`](file:///C:/Users/Dell/.gemini/antigravity/scratch/jtech27/src/data/projects.js):
- Each card has `title`, `supervisor`, `description`, `groupMembers` array, `techStack` pill array, `websiteUrl`, and `playStoreUrl`.
- **Automatic button hiding**: If `websiteUrl` or `playStoreUrl` is left empty (`""`), the respective button automatically hides from the UI.

---

## 🎨 Theme & Accessibility Standards
- **Color Palette**: Dark space canvas (`#0b0b1a`), primary amber CTA (`#fca311`), cyber purple (`#9333ea`), magenta (`#d946ef`), and neon cyan/teal (`#06b6d4`).
- **Typography**: Orbitron and Space Grotesk for headings, Inter for high legibility copy, and JetBrains Mono for system pills and tags.
- **Motion & Performance**: Includes full `prefers-reduced-motion` compliance. Background particles automatically tune their density and connection radii for high frame rate (60 FPS) rendering on mobile and desktop viewports.
- **Responsiveness**: Fully responsive across mobile (360px), tablet (768px), and desktop (1280px+).

---

© 2027 Department of Computer Science & Software Engineering, Jinnah University for Women (JUW), Karachi.
