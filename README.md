# Optivus - Next.js Version

A modern, high-performance website built with **Next.js 15**, **React 19**, and **Tailwind CSS**. This is a fully-featured, responsive web application with SEO optimization, dark mode support, and MDX content management.

## 🚀 Features

- **Next.js 15** - Latest React framework with App Router
- **React 19** - Latest React library with improved performance
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe development
- **MDX Support** - Write content with Markdown and JSX
- **Dark Mode** - Built-in theme switching with next-themes
- **Responsive Design** - Mobile-first, fully responsive layout
- **SEO Optimized** - Automatic sitemap generation
- **GTM Integration** - Google Tag Manager support
- **Disqus Comments** - Built-in comment system
- **Fast Development** - Turbopack for lightning-fast builds
- **Code Quality** - ESLint and Prettier configuration included

## 📁 Project Structure

```
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── about-us-v1/        # About page version 1
│   │   ├── about-us-v2/        # About page version 2
│   │   ├── blog/               # Blog listing
│   │   ├── blog-details/       # Individual blog posts
│   │   ├── contact/            # Contact page
│   │   ├── pricing/            # Pricing pages
│   │   ├── services/           # Services page
│   │   ├── team/               # Team page
│   │   └── page.tsx            # Home page
│   ├── config/                 # Configuration files
│   │   ├── config.json         # Main site config
│   │   ├── menu.json           # Navigation menu
│   │   ├── social.json         # Social links
│   │   └── theme.json          # Theme settings
│   ├── content/                # MDX content files
│   │   ├── blog/               # Blog posts
│   │   ├── about/              # About page content
│   │   └── sections/           # Page sections
│   ├── layouts/                # Layout components
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Utility functions
│   ├── styles/                 # Global CSS
│   ├── tailwind-plugin/        # Custom Tailwind plugins
│   └── types/                  # TypeScript type definitions
├── public/                     # Static assets
│   └── images/                 # Image files (AVIF format)
├── scripts/                    # Build and utility scripts
└── package.json                # Dependencies and scripts
```

## 🛠️ Prerequisites

- **Node.js** 18.17 or later
- **Yarn** 1.22.22 or later (or npm/pnpm)

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd optivus-nextjs-version
   ```

2. **Install dependencies:**
   ```bash
   yarn install
   ```

## 🏃 Getting Started

### Development Server

Run the development server with Turbopack for fast refresh:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Build for Production

```bash
yarn build
```

This will:
1. Generate JSON from content files
2. Build the Next.js application
3. Generate the sitemap automatically

### Preview Production Build

```bash
yarn preview
```

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `yarn dev` | Start development server with Turbopack |
| `yarn build` | Build for production |
| `yarn preview` | Preview production build |
| `yarn lint` | Run ESLint |
| `yarn format` | Format code with Prettier |
| `yarn generate-json` | Generate JSON from content |
| `yarn remove-darkmode` | Remove dark mode styling |

## ⚙️ Configuration

### Site Configuration

Edit `src/config/config.json` to customize:
- Site name and description
- Base URL path
- Trailing slashes
- Other site settings

### Navigation Menu

Update `src/config/menu.json` to modify the navigation structure.

### Theme Settings

Customize styling in `src/config/theme.json`.

### Social Links

Update `src/config/social.json` with your social media profiles.

## 📄 Content Management

Content is stored in `src/content/` as Markdown/MDX files. The site uses:

- **Marked** - Markdown parsing
- **next-mdx-remote** - MDX rendering
- **gray-matter** - Front matter parsing
- **remark-gfm** - GitHub Flavored Markdown support

### Adding Blog Posts

Create new `.md` files in `src/content/blog/` with front matter:

```markdown
---
title: "Your Post Title"
date: "2024-04-28"
image: "/path/to/image.avif"
---

Your content here...
```

## 🎨 Styling

- **Tailwind CSS** - Utility-first styling
- **Custom Plugins** - Bootstrap grid system and custom theme
- **Dark Mode** - Toggle via next-themes
- **Responsive** - Mobile-first approach

## 🔍 SEO Features

- Automatic sitemap generation (`next-sitemap`)
- Meta tags management
- robots.txt configuration
- Structured data support
- Open Graph tags

## 🌙 Dark Mode

The site includes built-in dark mode support using `next-themes`. Users can toggle between light and dark themes.

## 📱 Responsive Design

The site is fully responsive and works across all device sizes:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)

## 🚀 Deployment

### Netlify

The project includes a `netlify.toml` configuration for Netlify deployment:

```bash
yarn build
```

### Docker

A `Dockerfile` is included for containerized deployment:

```bash
docker build -t optivus .
docker run -p 3000:3000 optivus
```

### Other Platforms

The Next.js app is configured with `output: "standalone"` for easy deployment to any Node.js hosting platform (Vercel, Heroku, etc.).

## 📦 Key Dependencies

- **next-mdx-remote** - MDX content rendering
- **next-themes** - Theme management
- **next-sitemap** - Sitemap generation
- **swiper** - Touch slider component
- **aos** - Scroll animations
- **lenis** - Smooth scrolling
- **react-icons** - Icon library
- **disqus-react** - Comment system

## 🧪 Code Quality

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Type safety

Run linting:
```bash
yarn lint
```

Format code:
```bash
yarn format
```

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [MDX Documentation](https://mdxjs.com)

## 👤 Author

**rashaduldev** - Project maintainer

## 📄 License

UNLICENSED - All rights reserved

## 🤝 Support

For issues, questions, or contributions, please open an issue or pull request on the repository.

---

**Happy coding! 🎉**
