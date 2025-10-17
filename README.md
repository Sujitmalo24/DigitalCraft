# Professional Service Provider Website

## 🚀 Features

- **Responsive Design**: Optimized for all screen sizes
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Modern UI**: Clean, professional design with animations
- **Fast Performance**: Built with Vite for optimal loading speeds
- **SEO Optimized**: Meta tags and semantic HTML structure
- **Smooth Animations**: Framer Motion for engaging user experience

## 🛠️ Tech Stack

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Lucide React** - Beautiful, customizable icons

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── ...
├── pages/              # Page components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   └── ...
├── contexts/           # React contexts
│   └── ThemeContext.jsx
└── assets/             # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
```

This creates a `dist` folder with optimized production files.

### Preview Production Build

```bash
npm run preview
```

### Deployment Options

#### 1. Netlify (Recommended)
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your Git repository for automatic deployments

#### 2. Vercel
1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel --prod`
3. Follow the prompts

#### 3. GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "gh-pages -d dist"`
3. Update vite.config.js with base: '/your-repo-name/'
4. Run: `npm run build && npm run deploy`

#### 4. Static Hosting (Apache/Nginx)
1. Build the project: `npm run build`
2. Upload the `dist` folder contents to your web server
3. Configure server for SPA routing (redirect all routes to index.html)

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

### Theme Colors
Edit `tailwind.config.js` to customize colors and design tokens.

### Content
- Update page content in `src/pages/`
- Modify components in `src/components/`
- Add your business information and services

### SEO
- Update meta tags in `index.html`
- Add your business information
- Include relevant keywords

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email your-email@example.com or create an issue in this repository.
