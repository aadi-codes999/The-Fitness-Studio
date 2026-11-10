# THE FITNESS STUDIO - Frontend Website

A modern, responsive, frontend-only bodybuilding and athletic club website for **THE FITNESS STUDIO**.

## 🛠 Tech Stack
- **React.js** (v18)
- **Vite** (v6)
- **Tailwind CSS** (v3)
- **Framer Motion** (Fast, responsive 200–600ms micro-animations)
- **Lucide React** (Athletic and UI iconography)

---

## 🎨 Design & Palette
- **Black**: `#050505`
- **Dark Charcoal**: `#111111`
- **Athletic Red**: `#E50914`
- **White**: `#FFFFFF`
- **Grey**: `#A0A0A0`
- **Typography**: Anton & Bebas Neue (Headings) / Montserrat & Inter (Body)

---

## 📁 Project Structure

```
The-Fitness-Studio/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── hero-bodybuilder.png
│   │       ├── hero-bodybuilder-2.png
│   │       ├── gym.png
│   │       └── background.jpg
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Gallery.jsx
│   │   ├── Pricing.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── config/
│   │   └── gymConfig.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
```

---

## 🚀 Getting Started

To run the project locally in development mode:

```bash
npm install
npm run dev
```

The application will start on `http://localhost:3000`.

To create a production build:

```bash
npm run build
```

---

## ⚙️ Customization & Centralized Config

All business details, phone numbers, WhatsApp text messages, pricing cards, social handles, and gallery images are centralized in:

👉 [`src/config/gymConfig.js`](file:///c:/Coding/Projects/The-Fitness-Studio/src/config/gymConfig.js)

Editing values in `gymConfig.js` automatically updates the Navbar, Hero, Pricing cards, Contact section, and Footer.
