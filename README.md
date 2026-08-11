# Sarkin Mota Group — Digital Luxury Car Showroom 🏎️✨

An ultra-luxurious, cinematic digital car showroom prototype engineered with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **GSAP**. Built for elite automotive presentations, featuring a 360° turntable video experience, interactive vehicle catalog, and direct WhatsApp dealership integration.

---

## 🌟 Key Features

- 🎥 **Cinematic 360° Video Background**: Immersive high-definition video presentations for flagship supercars, hypercars, and ultra-luxury sedans (Porsche 911 GT3 RS, Mercedes-Maybach S 680, Ferrari 296 GTB, Rolls-Royce Spectre, etc.).
- 🏎️ **Interactive Luxury Car Catalog**: Complete specification matrix (horsepower, 0–100 km/h acceleration, top speed, drivetrain, engine, and bespoke finish) with dynamic navigation.
- 💬 **Direct WhatsApp & Concierge Integration**: Integrated private viewing modal and one-touch WhatsApp concierge messaging for immediate client acquisition inquiries.
- ⚡ **Ultra-Fluid Motion & Smooth Scroll**: Powered by GSAP power3 entry animations combined with Lenis smooth inertial scrolling.
- 🎨 **Glassmorphic Luxury Design System**: Tailored dark-mode UI featuring high-contrast obsidian black (`#060608`), regal gold (`#d4af37`), backdrop blur panels, and gold-accented typography.
- 📱 **Fully Responsive Layout**: Seamless experience across mobile devices, tablets, ultra-wide monitors, and 4K displays.
- 🚀 **Next.js App Router Architecture**: Built with server components, optimized dynamic routing (`/vehicles/[slug]`), and dynamic SEO metadata.

---

## 🛠️ Tech Stack

| Domain | Technology |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router & Turbopack) |
| **UI Library** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) & PostCSS |
| **Animations** | [GSAP 3](https://greensock.com/gsap/) |
| **Smooth Scrolling** | [Lenis](https://lenis.darkroom.engineering/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Deployment Target** | [Netlify](https://www.netlify.com/) / [Vercel](https://vercel.com/) |

---

## 📁 Directory Structure

```text
web-proto/
├── public/
│   └── assets/
│       ├── logo-transparent.png    # Brand luxury logo
│       └── videos/                 # 360° vehicle turntable loops (.mp4)
├── src/
│   ├── app/
│   │   ├── about/                  # About & heritage page
│   │   ├── contact/                # Private concierge contact page
│   │   ├── showroom/               # Turntable presentation experience
│   │   ├── vehicles/[slug]/        # Individual vehicle detail client & dynamic route
│   │   ├── globals.css             # Design system tokens & base styles
│   │   ├── layout.tsx              # Root Layout & metadata
│   │   └── page.tsx                # Main Landing Page
│   ├── components/
│   │   ├── hero/                   # Video hero banner component
│   │   ├── layout/                 # Navigation header, Footer, SmoothScroll provider
│   │   ├── showroom/               # Cinematic showroom, video player, overlay
│   │   └── ui/                     # Inquiry modal, buttons, section headings
│   ├── data/
│   │   └── vehicles.ts             # Central vehicle fleet database
│   └── lib/                        # Class merging utilities (clsx & tailwind-merge)
├── next.config.ts                  # Next.js configuration
├── package.json                    # Dependencies & scripts
└── README.md                       # Project documentation
```

---

## 🚀 Local Setup Instructions

Follow these steps to set up and run the prototype locally on your machine.

### Prerequisites

Ensure you have the following installed on your system:
- **Node.js**: `v18.18.0` or higher (recommended: Node.js 20 LTS)
- **npm** (comes with Node.js) or **pnpm** / **yarn**

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.name.git
   cd web-proto
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **View in Browser**
   Open your browser and navigate to:
   [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev`: Starts the Next.js development server with Turbopack fast refresh.
- `npm run build`: Compiles and builds the production bundle.
- `npm run start`: Runs the production server locally after building.
- `npm run lint`: Runs ESLint checks across the codebase.

---

## 🌐 Deploying to Netlify

You can deploy this Next.js project to **Netlify** using either the Netlify Web Interface or the Netlify CLI.

### Option A: Deployment via Netlify Web UI (Recommended)

1. **Push your code to GitHub** (follow the Git guide below).
2. Log in to [Netlify App](https://app.netlify.com/).
3. Click **"Add new site"** → **"Import an existing project"**.
4. Select **GitHub** as your Git provider and authorize Netlify.
5. Select your `web-proto` repository.
6. Configure the build settings (Netlify will auto-detect Next.js):
   - **Build Command**: `npm run build`
   - **Publish Directory**: `.next`
7. Click **"Deploy Site"**. Netlify will automatically install `@netlify/plugin-nextjs` and deploy your application with serverless functions and asset optimization.

### Option B: Deployment via Netlify CLI

1. Install Netlify CLI globally:
   ```bash
   npm install -g netlify-cli
   ```
2. Log in to your Netlify account:
   ```bash
   netlify login
   ```
3. Initialize and link your project:
   ```bash
   netlify init
   ```
4. Deploy to production:
   ```bash
   netlify deploy --build --prod
   ```

---

## 🐙 GitHub Publishing Guide

To initialize Git, commit all changes, and push your repository to GitHub, execute the following commands in your terminal:

```bash
# 1. Initialize Git (if not already initialized)
git init

# 2. Set the default main branch
git branch -M main

# 3. Stage all files (ensuring .gitignore is active)
git add .

# 4. Create your initial commit
git commit -m "feat: initial commit for Sarkin Mota luxury car showroom prototype"

# 5. Add your GitHub remote repository URL
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git

# 6. Push code to GitHub
git push -u origin main
```

> **Note**: Replace `YOUR_GITHUB_USERNAME` and `YOUR_REPOSITORY_NAME` with your actual GitHub username and repository name.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

Developed with precision by **Sarkin Mota Group**.
