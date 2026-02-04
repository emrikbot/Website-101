# Website-101: Arketipo Design Klonlama - PRD

## 📋 Proje Özeti
Arketipo Design (arketipodesign.com.tr) sitesinin klonlanması, navigasyon yapısı korunarak modern tasarım ile yeniden oluşturulması. Site dünyaca ünlü bir mimari ve iç mimari tasarım firmasının portföyünü içerir.

**Orijinal Site:** https://www.arketipodesign.com.tr
**GitHub Repo:** https://github.com/emrikbot/Website-101.git

---

## 🎯 Proje Hedefleri

### Birincil Hedefler
1. ✅ Site yapısını tamamen korumak (navigasyon, URL yapısı)
2. ✅ Tüm içerikleri klonlamak (metinler, görseller, multimedya)
3. ✅ Modern, dünya standartlarında tasarım uygulaması
4. ✅ Admin paneli ile dinamik içerik yönetimi
5. ✅ SEO dostu mimari
6. ✅ Responsive tasarım (mobil, tablet, desktop)

### İkincil Hedefler
- Yeni sayfa/proje ekleme kolaylığı
- Görsel galeri yönetimi
- Multi-language desteği (TR/EN)
- Performans optimizasyonu
- CDN entegrasyonu

---

## 🌐 Site Yapısı Analizi

### Klonlanan Veriler
- **100 HTML sayfası**
- **462 görsel** (JPG, PNG, SVG, GIF)
- **626 toplam dosya** (CSS, JS, fonts, assets)
- **~300MB veri**

### Sayfa Hiyerarşisi

#### 1. Ana Sayfalar (8)
- `/` - Ana Sayfa (Homepage)
- `/en` - English Homepage
- `/en/about` - Hakkımızda
- `/en/services` - Hizmetler
- `/en/projects` - Projeler
- `/en/future` - Gelecek Projeler
- `/en/contact` - İletişim
- `/en/offer` - Teklif

#### 2. Hizmetler (4 alt sayfa)
- `/en/services/interior-design` - İç Mimarlık
- `/en/services/spa-wellness-consultancy` - Spa & Wellness Danışmanlığı
- `/en/services/architecture` - Mimarlık
- `/en/services/product-design` - Ürün Tasarımı

#### 3. Projeler (Kategoriler + Detaylar)

**Ticari Projeler** (Commercial)
- `/en/projects/commercial` - Ticari Projeler Ana Sayfa
- `/en/projects/commercial/bodrum-private-villa`
- `/en/projects/commercial/aunde-teknik-office`
- `/en/projects/commercial/park-forbes-shopping-mall`
- `/en/projects/commercial/iga-airport`
- `/en/projects/commercial/soma-cimento-office`
- `/en/projects/commercial/nazarbayev-center-museum`

**Otelcılık Projeleri** (Hospitality)
- `/en/projects/hospitality` - Otel Projeleri Ana Sayfa
- `/en/projects/hospitality/grand-wyndham-hotel-ozdilek`
- `/en/projects/hospitality/hyatt-regency-tashkent`
- `/en/projects/hospitality/mall-of-istanbul-hilton`
- `/en/projects/hospitality/ng-phaselis-bay-hotel`
- `/en/projects/hospitality/regnum-carya-hotel-belek`
- `/en/projects/hospitality/renaissance-hotel-minsk`
- `/en/projects/hospitality/rixos-premium-bodrum-hotel-hospitality`
- `/en/projects/hospitality/rixos-saadiyat-island`
- `/en/projects/hospitality/the-land-of-legends-rixos`
- `/en/projects/hospitality/zabeel-saray-hotel-by-jumeirah`
- `/en/projects/hospitality/hospitality-project-list`
- Diğer otel projeleri...

**Ürün Tasarımı** (Product)
- `/en/projects/product` - Ürün Projeleri Ana Sayfa
- Detaylı ürün sayfaları...

**Restoran Projeleri** (Restaurant)
- `/en/projects/restaurant` - Restoran Ana Sayfa
- Detaylı restoran sayfaları...

**Spa Projeleri** (Spa)
- `/en/projects/spa` - Spa Ana Sayfa
- Detaylı spa sayfaları...

**Genel**
- `/en/projects/all-list-projects` - Tüm Projeler Listesi

#### 4. Gelecek Projeler (Future)
- `/en/future/future1` - Future 1
- `/en/future/future2` - Future 2
- `/en/future/future3` - Future 3
- `/en/future/future4` - Future 4
- `/en/future/future5` - Future 5
- `/en/future/future6` - Future 6
- `/en/future/future7` - Future 7

#### 5. Legal Sayfalar
- `/en/cookie-policy` - Çerez Politikası
- `/en/personal-data-protection-law` - Kişisel Verilerin Korunması Kanunu
- `/en/legal-notice` - Yasal Uyarı

#### 6. Diğer
- `/ik.html` - İnsan Kaynakları
- `/en/ik.html` - İnsan Kaynakları (EN)

---

## 🎨 Tasarım Kimliği

### Mevcut Tasarım Özellikleri
- **Renk Paleti:** Siyah (#231f20), Beyaz, Metalik gri
- **Tipografi:** Sans-serif, modern, clean
- **Layout:** Grid-based, masonry gallery
- **Animasyonlar:** Fade-in, parallax, hover effects
- **Image Treatment:** Full-width hero, gallery grids

### Yeni Tasarım Yaklaşımı
**"Dünya Çapında Web Tasarımcı" Kimliği ile:**
- Bold, modern tipografi
- Asimetrik grid layouts
- Micro-interactions (hover, click states)
- Smooth page transitions
- Custom cursor effects
- Gradient overlays
- Glassmorphism elements
- Video backgrounds (hero section)
- Custom animations (GSAP/Framer Motion)

### Renk Paleti Önerisi
- **Primary:** Deep Black (#0a0a0a)
- **Secondary:** Pure White (#ffffff)
- **Accent:** Gold (#c9a961) - lüks hissi için
- **Neutral:** Light Gray (#f5f5f5)
- **Dark Gray:** (#1a1a1a)

### Font Önerisi
- **Headings:** Playfair Display (Serif) - lüks ve sofistike
- **Body:** Inter (Sans-serif) - modern ve okunaklı
- **Navigation:** Space Grotesk - bold ve farklı

---

## 🔧 Teknoloji Stack

### Frontend
```yaml
Framework: Next.js 14 (App Router)
Language: TypeScript
Styling: Tailwind CSS
Animations: Framer Motion / GSAP
Icons: Lucide React / Heroicons
Images: Next.js Image + Cloudinary
Forms: React Hook Form + Zod
State Management: Zustand (küçük state), Redux Toolkit (büyük)
SEO: next-seo
```

### CMS & Backend
```yaml
CMS: Strapi v4 (Headless)
Database: PostgreSQL
ORM: Prisma
Authentication: NextAuth.js
File Upload: Cloudinary / AWS S3
Email: Resend / SendGrid
API: Next.js API Routes (REST + optional GraphQL)
```

### Admin Panel
```yaml
Framework: Strapi Admin Panel (builtin)
Custom UI: React + Tailwind
Dashboard: Custom Strapi dashboard widgets
```

### Deployment & DevOps
```yaml
Hosting: Vercel (frontend) + Railway/Render (Strapi)
CDN: Cloudflare / AWS CloudFront
CI/CD: GitHub Actions
Monitoring: Vercel Analytics, Sentry (errors)
Testing: Vitest, Playwright (E2E)
Version Control: GitHub
```

---

## 📊 Database Schema (Prisma)

### 1. Page (Sayfalar)
```prisma
model Page {
  id          String   @id @default(cuid())
  slug        String   @unique
  title       Json     // TR/EN support
  content     Json     // Rich text
  metaTitle   Json?
  metaDesc    Json?
  status      Status   @default(PUBLISHED)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  sections    Section[]
  seo         Seo?
}

enum Status {
  DRAFT
  PUBLISHED
  ARCHIVED
}
```

### 2. Project (Projeler)
```prisma
model Project {
  id          String        @id @default(cuid())
  slug        String        @unique
  title       Json          // TR/EN
  description Json          // Rich text
  category    Category      @relation(fields: [categoryId])
  categoryId  String
  location    Json?
  year        Int?
  client      String?
  images      Image[]       @relation
  status      Status        @default(PUBLISHED)
  order       Int           @default(0)
  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt

  features    Feature[]
  awards      Award[]
}
```

### 3. Category (Kategoriler)
```prisma
model Category {
  id          String    @id @default(cuid())
  slug        String    @unique
  name        Json      // TR/EN
  description Json?
  icon        String?
  order       Int       @default(0)

  projects    Project[]
  services    Service[]
}
```

### 4. Service (Hizmetler)
```prisma
model Service {
  id          String    @id @default(cuid())
  slug        String    @unique
  title       Json      // TR/EN
  description Json      // Rich text
  content     Json      // Detailed content
  icon        String?
  category    Category? @relation(fields: [categoryId])
  categoryId  String?
  order       Int       @default(0)

  projects    Project[]
}
```

### 5. Image (Görseller)
```prisma
model Image {
  id          String    @id @default(cuid())
  url         String
  alt         Json      // TR/EN
  caption     Json?
  width       Int
  height      Int
  format      String    // jpg, png, webp
  size        Int       // bytes

  project     Project?  @relation(fields: [projectId])
  projectId   String?
  page        Page?     @relation(fields: [pageId])
  pageId      String?

  order       Int       @default(0)
}
```

### 6. Seo (SEO Meta)
```prisma
model Seo {
  id          String   @id @default(cuid())
  pageId      String   @unique
  page        Page     @relation(fields: [pageId])

  title       Json
  description Json
  keywords    Json?
  ogImage     String?
  twitterCard String?  // summary, summary_large_image
}
```

### 7. Feature (Özellikler - Projects için)
```prisma
model Feature {
  id          String   @id @default(cuid())
  title       Json
  description Json?
  icon        String?

  project     Project  @relation(fields: [projectId])
  projectId   String
}
```

### 8. Award (Ödüller)
```prisma
model Award {
  id          String   @id @default(cuid())
  title       Json
  year        Int
  organization String?

  project     Project  @relation(fields: [projectId])
  projectId   String
}
```

---

## 🎨 UI/UX Tasarım Kılavuzu

### Page Components

#### 1. Homepage (Ana Sayfa)
- **Hero Section:** Full-screen video/background, bold typography, CTA butonu
- **Featured Projects:** 6-8 destacado projeler, grid layout
- **Stats Section:** 29+ years, 200+ projects, 50+ awards
- **Services Overview:** 4 hizmet kartı, hover effects
- **Client Logos:** Marquee animation
- **Call to Action:** "Let's create together"

#### 2. Projects Page (Projeler)
- **Filter:** Kategori filtresi (All, Hospitality, Commercial, Product, Restaurant, Spa)
- **Grid:** Masonry layout, lazy loading
- **Hover Effect:** Image zoom + overlay + project info
- **Pagination:** Load more button

#### 3. Project Detail Page (Proje Detay)
- **Hero:** Full-width hero image, title, location, year
- **Gallery:** Multiple images, lightbox integration
- **Description:** Rich text content
- **Features:** Icon + text list
- **Awards:** Award badges
- **Related Projects:** 3-4 similar projects
- **CTA:** "Start your project"

#### 4. Services Page (Hizmetler)
- **Header:** "Services" with brief intro
- **Cards:** 4 service cards with icons
- **Detail:** Hover reveals more info
- **Process:** "How we work" section

#### 5. About Page (Hakkımızda)
- **Hero:** Team photo or studio shot
- **Story:** Company history
- **Team:** Team members grid
- **Values:** Mission, vision, values
- **Awards:** Awards timeline
- **Stats:** Years, projects, awards

#### 6. Contact Page (İletişim)
- **Hero:** "Let's talk" heading
- **Form:** Name, email, project type, message
- **Info:** Address, email, phone, map
- **Social:** Social media links

### Navigation Structure
```
┌─────────────────────────────────────┐
│  LOGO    | Projects | About | Services | Contact | MENU │
└─────────────────────────────────────┘

Mobile: Hamburger menu overlay
```

---

## 📝 Admin Panel Özellikleri

### Dashboard
- **Stats:** Total projects, page views, inquiries
- **Recent Activity:** Last updates
- **Quick Actions:** Add project, add page

### Content Management
1. **Pages CRUD**
   - Create/Edit/Delete pages
   - Rich text editor (TinyMCE / TipTap)
   - SEO fields (meta title, description)

2. **Projects CRUD**
   - Add/edit projects
   - Upload images (drag & drop)
   - Set category
   - Add features, awards
   - Reorder

3. **Categories CRUD**
   - Manage project categories
   - Reorder
   - Add icons

4. **Services CRUD**
   - Add/edit services
   - Rich text content

5. **Media Library**
   - Upload images
   - Organize folders
   - Alt text editing
   - Image optimization

6. **SEO Management**
   - Meta tags per page
   - Sitemap generation
   - Robots.txt

7. **Settings**
   - Site info (title, logo, favicon)
   - Contact info
   - Social links
   - Analytics (GA4, GSC)

---

## 🚀 API Endpoints

### Public API
```
GET  /api/projects          - All projects (with filters)
GET  /api/projects/:slug    - Single project
GET  /api/services          - All services
GET  /api/services/:slug    - Single service
GET  /api/pages/:slug       - Page content
GET  /api/categories        - All categories
```

### Admin API (Protected)
```
POST   /api/admin/projects      - Create project
PUT    /api/admin/projects/:id  - Update project
DELETE /api/admin/projects/:id  - Delete project
POST   /api/admin/upload         - Upload image
PUT    /api/admin/settings      - Update settings
```

---

## 📱 Responsive Breakpoints

```css
Mobile: 375px - 767px
Tablet: 768px - 1023px
Desktop: 1024px+
```

---

## ⚡ Performance Optimizasyonu

1. **Image Optimization**
   - WebP format
   - Lazy loading
   - Responsive sizes
   - CDN delivery

2. **Code Splitting**
   - Route-based splitting
   - Dynamic imports

3. **Caching**
   - CDN edge caching
   - Next.js incremental static regeneration

4. **Minification**
   - CSS/JS minification
   - HTML minification

5. **Lighthouse Score Hedefleri**
   - Performance: 90+
   - Accessibility: 100
   - Best Practices: 95+
   - SEO: 100

---

## 🔐 Güvenlik

- NextAuth.js ile authentication
- Role-based access control (Admin, Editor)
- Rate limiting
- CSRF protection
- SQL injection prevention (Prisma)
- XSS protection
- Content Security Policy (CSP)

---

## 📊 Test Planı

### Unit Tests (Vitest)
- Component tests
- Utility function tests
- API route tests

### E2E Tests (Playwright)
- Navigation flow
- Form submissions
- Image uploads
- Admin CRUD operations

### Manual Testing
- Cross-browser testing (Chrome, Firefox, Safari)
- Mobile testing (iOS, Android)
- Performance testing (Lighthouse)

---

## 🎯 Success KPIs

1. **Performance:** Lighthouse score 90+ all metrics
2. **SEO:** Index within 48 hours, top 10 for brand keywords
3. **Content:** 100% page migration success
4. **Admin:** Easy content updates (<5 min per change)
5. **UX:** Bounce rate <40%, avg session >2 min

---

## 📅 Timeline (Tahmini)

| Faz | Süre | Görevler |
|-----|------|----------|
| 1. Setup | 1 gün | Tech stack kurulumu, git repo yapılandırması |
| 2. Database | 2 gün | Prisma schema, migrations, Strapi kurulumu |
| 3. Frontend Base | 3 gün | Next.js setup, layout, navigation, basic components |
| 4. Content Migration | 5 gün | İçeriklerin Strapi'ya yüklenmesi |
| 5. Frontend Pages | 7 gün | Tüm sayfaların oluşturulması |
| 6. Admin Panel | 3 gün | Strapi admin özelleştirmesi |
| 7. Design & Polish | 4 gün | Animasyonlar, micro-interactions, responsive |
| 8. Testing | 2 gün | Unit tests, E2E tests, manual testing |
| 9. Deploy | 1 gün | Vercel + Strapi deploy |
| **TOPLAM** | **28 gün** | ~4 hafta |

---

## 🚧 Riskler ve Mitigasyon

| Risk | Olasılık | Etki | Mitigasyon |
|------|----------|------|------------|
| İçerik migrasyonu zorlaşırsa | Medium | High | Strapi API ile bulk import |
| Performance sorunları | Low | Medium | Early optimization, CDN |
| SEO indexleme gecikmesi | Low | Medium | Sitemap, robots.txt, GSC submit |
| Admin panel karmaşası | Low | Medium | User testing, documentation |

---

## 📌 Notlar

1. **Google Docs Erişimi:** Erişim hatası nedeniyle docs içeriği bu PRD'ye dahil edilemedi
2. **Tüm Sayfalar:** 100 HTML dosyası başarılı bir şekilde klonlandı
3. **Görseller:** 462 görsel organize edildi
4. **GitHub Repo:** https://github.com/emrikbot/Website-101.git

---

**PRD v1.0** - 2026-02-04
**Author:** Claw (OpenClaw AI Assistant)
**Status:** Draft - Awaiting Approval
