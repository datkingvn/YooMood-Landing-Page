# YooMood Website

A beautiful and modern landing page for YooMood - your personal mood journal app. This Next.js website showcases YooMood's features with smooth animations, multilingual support, and an engaging user experience.

## ✨ Features

- 🌍 **Multi-language Support (i18n)** - Supports 5 languages:
  - English
  - Tiếng Việt (Vietnamese)
  - 中文 (Chinese)
  - 한국어 (Korean)
  - 日本語 (Japanese)

- 🎨 **Beautiful Animations**
  - Interactive Rive animations for desktop
  - Lottie animations for mobile and UI elements
  - Smooth transitions and hover effects

- 📱 **Responsive Design**
  - Mobile-first approach
  - Optimized for all screen sizes
  - Touch-friendly interface

- 🎯 **Key Highlights**
  - Mood streak tracking
  - Aesthetic mood board
  - Private mode for personal diary
  - 100% free with no ads

## 🚀 Tech Stack

- **Framework**: Next.js 16
- **React**: 19.2.0
- **Styling**: Tailwind CSS 4
- **Animations**: 
  - Lottie React
  - Rive App (for interactive animations)
- **Language**: JavaScript

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd website-yoomood
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

## 🛠️ Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The page auto-updates as you edit the files in `src/app/`.

## 📁 Project Structure

```
website-yoomood/
├── public/                 # Static assets
│   ├── *.json            # Lottie animation files
│   ├── mood-machine.riv  # Rive animation file
│   └── hat-yoomood.png   # Brand assets
├── src/
│   └── app/
│       ├── components/    # React components
│       │   └── LottieBegin.js
│       ├── globals.css    # Global styles
│       ├── layout.js      # Root layout
│       └── page.js        # Main page
├── package.json
└── README.md
```

## 🎨 Customization

### Adding a New Language

1. Add language code to `LANGUAGES` array in `src/app/page.js`
2. Add translations object to `TRANSLATIONS` object
3. The language switcher will automatically include it

### Modifying Animations

- **Lottie animations**: Replace JSON files in `/public/`
- **Rive animations**: Update `mood-machine.riv` file
- Configure state machines in `src/app/components/LottieBegin.js`

### Styling

The project uses Tailwind CSS 4. Modify styles in:
- `src/app/globals.css` for global styles
- Component files using Tailwind utility classes

## 🔧 Build & Deploy

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

### Deploy on Vercel

The easiest way to deploy is using [Vercel Platform](https://vercel.com/new):

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository to Vercel
3. Deploy with one click

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 📝 License

This project is private and proprietary.

## 💝 About YooMood

YooMood is your little corner to drop all your feelings every day, vent with your besties and look back at your emotional journey through cute charts, mood streaks & chill animations.

**YooMood · Where every feeling is heard.**

---

Made with ❤️ for mood tracking
