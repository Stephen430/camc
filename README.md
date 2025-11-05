# Church Website

A modern, responsive church website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🏠 **Home Page** - Welcome visitors with a beautiful hero section
- 📖 **About** - Share your church's history, mission, and values
- 🎤 **Sermons** - Archive of sermon recordings and messages
- 📅 **Events** - Calendar of upcoming church events and activities
- 🤝 **Ministries** - Showcase different ministry groups
- 📧 **Contact** - Easy ways for people to get in touch
- 💝 **Donation** - Secure online giving platform

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                  # Next.js app directory
│   ├── page.tsx         # Home page
│   ├── about/           # About page
│   ├── sermons/         # Sermons page
│   ├── events/          # Events page
│   ├── ministries/      # Ministries page
│   ├── contact/         # Contact page
│   ├── donate/          # Donation page
│   └── layout.tsx       # Root layout
├── components/          # Reusable components
├── public/             # Static assets
└── styles/             # Global styles
```

## Customization

- Update church information in the component files
- Replace placeholder images in the `public` folder
- Modify colors in `tailwind.config.ts`
- Add your church's branding and logo

## Build for Production

```bash
npm run build
npm start
```

## License

MIT
