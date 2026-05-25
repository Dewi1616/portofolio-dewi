# Dewi's Portfolio - React Web Application

A modern, responsive portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion. Featuring smooth animations, interactive components, and a beautiful design showcasing digital business expertise, product strategy, and professional achievements.

## 🎯 Features

- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive design (Mobile-first)
- 🎨 Modern UI with Tailwind CSS
- ⚡ Built with Vite for fast development
- 📦 TypeScript for type safety
- 🔍 SEO optimized
- 🎭 Interactive modals and sections
- 📊 Comprehensive portfolio sections
- 🌙 Beautiful gradient backgrounds and effects

## 📚 Project Structure

```
web porto/
├── src/
│   ├── components/              # React components
│   │   ├── GlobalStyles.tsx     # Global styling component
│   │   ├── HeroSection.tsx      # Hero section with navigation
│   │   ├── AboutSection.tsx     # About and education
│   │   ├── SkillsSection.tsx    # Skills showcase
│   │   ├── ExperienceSection.tsx # Professional experience
│   │   ├── ProjectsSection.tsx  # Project portfolio
│   │   ├── AchievementsSection.tsx # Achievements
│   │   ├── OrganizationsSection.tsx # Organizations
│   │   ├── Footer.tsx           # Footer with contact
│   │   ├── SectionHeading.tsx   # Reusable heading component
│   │   ├── FullscreenModal.tsx  # Modal component
│   │   └── ScrollProgress.tsx   # Scroll progress indicator
│   ├── data/
│   │   └── portfolioData.ts     # Portfolio content data
│   ├── styles/
│   │   └── main.css             # Global styles and Tailwind
│   ├── App.tsx                  # Main app component
│   └── main.tsx                 # React entry point
├── public/                      # Static assets
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── vite.config.ts               # Vite configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
└── .eslintrc.json               # ESLint configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 16.0.0
- npm >= 8.0.0

### Installation

1. **Navigate to project directory:**
```bash
cd "web porto"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

## 📝 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting check
npm run lint

# Build and preview combined
npm run serve

# Prepare for deployment
npm run deploy
```

## 🛠️ Development

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and use it in `src/App.tsx`
3. Add corresponding CSS classes in `src/styles/main.css`

### Updating Content

Portfolio content is centralized in `src/data/portfolioData.ts`. Edit this file to:
- Update project information
- Add/remove skills
- Update experience
- Modify achievements
- Update organization details

### Styling

The project uses **Tailwind CSS** for styling. Custom styles are in:
- `src/styles/main.css` - Global styles
- `tailwind.config.js` - Tailwind configuration
- Inline Tailwind classes in components

## 📦 Build

Create a production build:

```bash
npm run build
```

This generates optimized files in the `dist/` directory ready for deployment.

## 🌐 Deployment Options

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions to:
- **Netlify** (Recommended for beginners)
- **Vercel**
- **GitHub Pages**
- **AWS**
- **Heroku**
- **Custom Server**

## 📖 Development Workflow

See [DEVELOPMENT.md](./DEVELOPMENT.md) for:
- Development environment setup
- Git workflow
- Code style guidelines
- Testing and validation
- Performance optimization

## 🔧 Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 📄 License

© 2026 Dewi Puspita Sari. All rights reserved.

## 📞 Contact

- Email: dewipspitasarii@gmail.com
- LinkedIn: linkedin.com/in/dewi-ps
- Instagram: instagram.com/dewi.ps_

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
