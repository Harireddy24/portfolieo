# Hari Narayana Reddy Machupalli — Portfolio Website

A modern, responsive, dark-themed personal portfolio built with **Next.js App Router**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, configured for seamless deployment on **Vercel**.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS (dark/light mode toggle)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Contact API:** Next.js Route Handler (`app/api/contact/route.ts`) with validation, honeypot spam protection, rate limiting, and optional Resend/Webhook email delivery

---

## Folder Structure

```text
.
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts        # Server-side validated contact API
│   ├── icon.svg                # App icon
│   ├── layout.tsx              # Root layout, fonts, SEO & Open Graph metadata
│   ├── loading.tsx             # Route loading state
│   ├── not-found.tsx           # Custom 404 page
│   └── page.tsx                # Main portfolio page
├── components/
│   ├── About.tsx               # About & career objective section
│   ├── Certifications.tsx      # Certifications grid
│   ├── Contact.tsx             # Validated contact form & direct links
│   ├── Experience.tsx          # Internships & Education timeline
│   ├── Footer.tsx              # Footer with quick links & back-to-top
│   ├── Hero.tsx                # Animated hero section & CTAs
│   ├── MotionPrimitives.tsx    # Reusable scroll-reveal & section headers
│   ├── Navbar.tsx              # Responsive sticky navbar + mobile menu
│   ├── ProfileAvatar.tsx       # Stylized developer & analytics avatar card
│   ├── Projects.tsx            # Filterable project showcase
│   ├── Skills.tsx              # Progress-free skill cards & stage legend
│   ├── ThemeProvider.tsx       # Dark/light theme context
│   └── ThemeToggle.tsx         # Theme toggle button
├── data/
│   └── portfolio.ts            # Centralized profile, skills, projects & resume data
├── lib/
│   ├── utils.ts                # Classname & badge style helpers
│   └── validation.ts           # Shared contact form validation
├── public/
│   └── Hari_Narayana_Reddy_Resume.pdf
├── styles/
│   └── globals.css             # Tailwind layers & custom glassmorphism utilities
├── .env.example                # Optional environment variables template
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Local Development Instructions

### 1. Prerequisites
- **Node.js** 18.18+ (or Node 20/22/24 LTS)
- **npm** 9+

### 2. Install Dependencies
```bash
npm install
```
> **Windows PowerShell note:** If PowerShell blocks `npm` scripts due to execution policy, run `npm.cmd install` and `npm.cmd run dev`.

### 3. Configure Environment Variables (Optional)
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
- Leave `RESEND_API_KEY` empty for local testing (submissions validate and log cleanly on the server).
- For live email delivery via [Resend](https://resend.com), set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in `.env.local` (never prefix secret keys with `NEXT_PUBLIC_`).

### 4. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build Check
```bash
npm run typecheck
npm run lint
npm run build
```

---

## Customizing Content & Placeholder Links

All portfolio content lives in `data/portfolio.ts`:
- Update `PROFILE.githubUrl` once your GitHub profile URL is ready.
- Update `PROJECTS[i].githubUrl` and `PROJECTS[i].liveUrl` as you publish project repositories and live demos.
- Replace `public/Hari_Narayana_Reddy_Resume.pdf` anytime with an updated PDF resume using the same filename.

---

## GitHub Upload Instructions

```bash
git init
git add .
git commit -m "Initial portfolio website build"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## Step-by-Step Vercel Deployment Instructions

1. **Push your repository** to GitHub using the steps above.
2. **Sign in to Vercel** at [https://vercel.com](https://vercel.com) using your GitHub account.
3. Click **Add New... → Project** and import your GitHub repository.
4. Keep the auto-detected **Framework Preset: Next.js** (build command: `next build`, output directory: `.next`).
5. Expand **Environment Variables** and add:
   - `NEXT_PUBLIC_SITE_URL` = your Vercel URL (e.g., `https://your-portfolio.vercel.app`)
   - *(Optional)* `RESEND_API_KEY` = your Resend server API key
   - *(Optional)* `CONTACT_TO_EMAIL` = `harireddu2003@gmail.com`
6. Click **Deploy**. Vercel will install dependencies, run `next build`, and publish your live site with automatic HTTPS and preview deployments on future pushes.
