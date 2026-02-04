# Arketipo Design Clone - Website-101

A modern, high-performance portfolio website for Arketipo Design, featuring:
- Next.js 14 (App Router)
- Strapi v5 Headless CMS
- TypeScript + Tailwind CSS
- Framer Motion animations
- Custom cursor effects

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn or pnpm

### Installation

```bash
# Install dependencies
cd ~/Projects/Website-101
npm install

# Copy environment variables
cp .env.local.example .env.local

# Edit .env.local with your Strapi API token
nano .env.local
```

### Development

```bash
# Start Next.js dev server
npm run dev

# Start Strapi backend (in separate terminal)
cd ~/Projects/Website-101/backend
npm run develop
```

Access the site at [http://localhost:3000](http://localhost:3000)

Access the Strapi admin panel at [http://localhost:1337/admin](http://localhost:1337/admin)

## 📁 Project Structure

```
Website-101/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx           # Home page
│   ├── projects/          # Projects page
│   │   └── [slug]/     # Dynamic project detail pages
│   ├── services/           # Services page
│   ├── about/              # About page
│   └── contact/            # Contact page
├── components/            # Reusable components
│   ├── sections/           # Page sections (HeroSection, etc.)
│   ├── skeletons/          # Loading skeletons
│   └── ui/                # UI components (CustomCursor, etc.)
├── lib/                   # Utility libraries
│   └── strapi.ts          # Strapi API client (TypeScript)
├── backend/               # Strapi CMS (headless)
│   ├── src/
│   │   ├── api/           # Content types
│   │   ├── admin/         # Admin panel configuration
│   │   └── extensions/    # Custom plugins
│   ├── config/             # Strapi configuration
│   └── .env                # Backend environment variables
├── public/                # Static assets
├── .env.local             # Frontend environment variables
└── package.json           # Project dependencies
```

## 📝 Environment Variables

### Frontend (.env.local)

```bash
# Strapi CMS Configuration
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_API_TOKEN=your-strapi-api-token-here

# Site Configuration
NEXT_PUBLIC_SITE_NAME=Arketipo Design
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Analytics (Optional)
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GTM_ID=
```

### Backend (backend/.env)

```bash
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=arketipo
DATABASE_USERNAME=strapi
DATABASE_PASSWORD=strapi123
APP_KEYS=your-app-key-1,your-app-key-2,your-app-key-3,your-app-key-4
API_TOKEN_SALT=your-api-token-salt
ADMIN_JWT_SECRET=your-admin-jwt-secret
JWT_SECRET=your-jwt-secret
```

## 🎨 Features

### Frontend
- ⚡ Next.js 14 with App Router
- 🎨 Tailwind CSS for styling
- 🎬 Framer Motion for advanced animations
- 🖱️ Custom cursor with trail effects
- 📱 Responsive design (mobile + desktop)
- 🔗 TypeScript for type safety
- 📝 SEO metadata (Open Graph, Twitter Cards)
- ♿ Accessible (WCAG compliant)
- 🎯 Performance optimized (lazy loading, code splitting)

### Backend (Strapi CMS)
- 🎯 Headless CMS architecture
- 📊 Content management
- 👤 Admin panel
- 🔄 API endpoints
- 🔐 Authentication
- 📁 Media library

### Pages
1. **Home** - Hero section, featured projects, services overview, stats
2. **Projects** - Filterable project grid, category filtering
3. **Project Detail** - Dynamic pages for each project (/projects/[slug])
4. **Services** - Service cards, process section
5. **About** - Tabs (Story, Team, Values, Awards)
6. **Contact** - Contact form, contact information

## 🚀 Deployment

### Deploy with Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy frontend
vercel --prod
```

### Deploy Strapi with Railway/Render

1. Push backend code to GitHub
2. Connect Railway/Render to GitHub
3. Deploy from GitHub repository

## 📊 Performance

### Lighthouse Scores (Target)
- **Performance:** 90+
- **Accessibility:** 100
- **Best Practices:** 95+
- **SEO:** 100

### Optimization Techniques
- Next.js Image optimization
- Static generation (ISR)
- Code splitting
- Lazy loading
- Minification
- CDN delivery

## 🔧 Strapi Admin Setup

### First-Time Setup

1. **Access Admin Panel**
   ```
   URL: http://localhost:1337/admin
   ```

2. **Create Admin Account**
   - Email: `admin@arketipo.com`
   - Password: `Admin123!`
   - Username: `admin`

3. **Create Content Types**

   **Categories**
   - Collection name: `categories`
   - Fields: `name` (Text), `description` (Text), `icon` (Text), `order` (Integer)

   **Projects**
   - Collection name: `projects`
   - Fields: `title` (Text), `slug` (UID), `description` (Rich Text), `category` (Relation), `images` (Media)

   **Services**
   - Collection name: `services`
   - Fields: `title` (Text), `slug` (UID), `description` (Rich Text), `content` (Rich Text)

4. **Generate API Token**
   - Go to Settings → API Tokens
   - Create new token with Read and Find permissions
   - Copy token and add to frontend `.env.local`

## 📚 Technologies

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **CMS:** Strapi v5
- **Database:** PostgreSQL
- **Package Manager:** npm

## 📄 License

This project is a clone/derivative work based on [arketipodesign.com.tr](https://www.arketipodesign.com.tr).

## 🤝 Contributing

This is a development project. Contributions are not accepted at this time.

## 📞 Support

For questions or issues, please contact the development team.

---

**Last Updated:** February 4, 2026
**Version:** 1.0.0
