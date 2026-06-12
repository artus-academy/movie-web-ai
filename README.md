# ArtUs Academy Web & AI Workshop: Moogle

Welcome to the **ArtUs Academy Web, AI, and Deployment Workshop** repository! This hands-on project showcases **Moogle**, a modern movie search application integrated with The Movie Database (TMDB) API. 

## 🌐 Live Webpage
The live, deployed version of the application is available at:
👉 **[https://moviewebai.vercel.app](https://moviewebai.vercel.app)**

---

## 🎓 Workshop Tracks & Concepts Covered

This workshop is structured into three main phases designed to guide students through the modern web development lifecycle:

### 1. 💻 The Web Track
- **Framework & Routing:** Bootstrapped with **Next.js 16 (App Router)** and **React 19**, exploring modern component models and layouts.
- **Styling & UI:** Uses **Tailwind CSS v4** for high-performance styling, modern custom theme variables, and visual design.
- **Component Design:** Modular components (e.g., Movie Cards, Search Bar, Layout containers) combined with utility UI primitives (Badge, Card, Input, Button) styled with `class-variance-authority` and `clsx`.

### 2. 🤖 AI & API Integration Track
- **API Connectivity:** Interacts dynamically with the **TMDB (The Movie Database) API** to retrieve and list movies matching search queries.
- **Security & Server Actions:** Explores security best practices by converting client-side API calls into Next.js **Server Actions** (`"use server"`). This keeps the secret `TMDB_API` key safely executed on the server, avoiding any leakage to the browser's network inspect tools.

### 3. 🚀 Deployment Track
- **Hosting on Vercel:** Deploying the Next.js production build using Vercel.
- **Production Settings:** Setting up custom domains, production aliases, and managing secure environment variables (`TMDB_API`) directly within the Vercel dashboard.

---

## 🛠️ Technology Stack
* **Core:** Next.js 16 (App Router), React 19, TypeScript
* **Styling:** Tailwind CSS v4, PostCSS
* **Icons:** Lucide React
* **Data Fetching:** Native `fetch` with server-side actions

---

## ⚙️ Getting Started

To run this project locally, follow these steps:

### 1. Clone & Install Dependencies
First, install the project dependencies:
```bash
npm install
```

### 2. Configure Environment Variables
Create a file named `.env` (or `.env.local`) in the root directory and add your TMDB API key:
```env
TMDB_API=your_tmdb_api_key_here
```

### 3. Start the Development Server
Run the local dev server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📦 Deployment

This project is configured to easily deploy to **Vercel**:

1. Install the Vercel CLI globally or use `npx`:
   ```bash
   npm install -g vercel
   ```
2. Link and deploy your project:
   ```bash
   vercel deploy --prod
   ```
3. Ensure you add `TMDB_API` as an environment variable in your **Vercel Project Settings**.

---

## 📄 License

This project is licensed under the [MIT License](file:///Users/nikhil/projects/artus-academy/web-ai-workshop/LICENSE).
