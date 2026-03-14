# ReplyFlow - AI Google Review Reply Automation

A premium, modern SaaS website built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- ✨ Clean, minimalist design inspired by Linear, Stripe, and Notion
- 🎨 Soft neutral color palette with subtle gradients
- 🎯 Premium startup aesthetic with strong typography
- 📱 Fully responsive and mobile-first
- ⚡ Smooth scroll animations and micro-interactions
- 🚀 Performance optimized
- 💎 Glassmorphism effects used sparingly
- 🎭 Interactive dashboard previews and product demos

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS 4+
- **Animations**: Framer Motion 12+
- **Language**: TypeScript
- **Fonts**: Inter (Google Fonts)

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## Project Structure

```
replyflow-website/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section with interactive dashboard
│   ├── SocialProof.tsx     # Social proof section
│   ├── Problem.tsx         # Problem statement section
│   ├── Solution.tsx        # Solution overview with flow diagram
│   ├── Features.tsx        # 6 feature cards
│   ├── ProductDemo.tsx     # Interactive dashboard demo
│   ├── Benefits.tsx        # Benefits section
│   ├── Agency.tsx          # Agency-focused section
│   ├── Integrations.tsx    # Integrations showcase
│   ├── Testimonials.tsx    # Customer testimonials
│   ├── Pricing.tsx         # 3-tier pricing with toggle
│   ├── Comparison.tsx      # Comparison table
│   ├── FAQ.tsx             # FAQ accordion
│   ├── FinalCTA.tsx        # Final call-to-action
│   └── Footer.tsx          # Footer
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Design Philosophy

This website follows a premium SaaS design aesthetic:

- **Minimalist**: Clean layouts with ample whitespace
- **Typography-focused**: Large, modern headings with Inter font
- **Subtle animations**: Framer Motion for smooth micro-interactions
- **Product-first**: Real dashboard mockups and interactive demos
- **Conversion-optimized**: Clear CTAs throughout

## Color Palette

- **Primary**: Warm white (#FAFAFA), Charcoal (#111111)
- **Accent**: Soft purple (#7C5CFF), Coral (#FF6B6B), Muted teal (#2EC4B6)

## Customization

### Update Colors

Edit `tailwind.config.ts` to customize the color palette:

```typescript
colors: {
  primary: {
    white: '#FAFAFA',
    charcoal: '#111111',
  },
  accent: {
    purple: '#7C5CFF',
    coral: '#FF6B6B',
    teal: '#2EC4B6',
  },
}
```

### Modify Sections

Each section is a separate component in the `components/` directory. Simply edit the component file to update content, styling, or animations.

## License

MIT
