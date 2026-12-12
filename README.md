<div align="center">

# 🧞‍♂️ PortfolioGenie
### AI-Powered Developer Portfolio Builder & CV-to-Portfolio Generator

[![React](https://img.shields.io/badge/React-19.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini_AI-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.18-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Ready-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

*Graduation Project — **Digital Egypt Pioneers Initiative (DEPI)** Frontend Web Development Track*

[Live Demo](#) • [Repository](https://github.com/salsabila-adel/DEPI_GP_R5) • [Report an Issue](https://github.com/salsabila-adel/DEPI_GP_R5/issues)

</div>

---

## 📋 Table of Contents
- [What is PortfolioGenie?](#-what-is-portfoliogenie)
- [How It Works](#-how-it-works)
- [Key Features](#-key-features)
- [Tech Stack & Libraries](#-tech-stack--libraries)
- [Installation & Local Setup](#-installation--local-setup)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Team Members](#-team-members)

---

## 💡 What is PortfolioGenie?

**PortfolioGenie** is a modern, AI-assisted web application that helps developers and tech professionals turn their resume/CV and GitHub repositories into a polished, shareable portfolio in minutes.

Instead of building layouts from scratch or manually copying project details, users can upload their existing CV (`PDF`, `DOCX`, or `TXT`), import repositories directly from GitHub, refine every section with contextual AI copywriting, preview changes live, share a public portfolio link, or export a print-ready PDF.

---

## ⚙️ How It Works

┌─────────────────┐    ┌──────────────────────┐    ┌─────────────────────┐    ┌──────────────────────┐
│ 1. Auth & Setup │ ─▶ │ 2. CV & GitHub Sync  │ ─▶ │ 3. AI Polish & Live │ ─▶ │ 4. Share & Export    │
│ Sign up / Login │    │ Upload CV / Fetch    │    │ Field-by-field AI & │    │ Public URL & PDF     │
│                 │    │ GitHub Repositories  │    │ Dark/Light Preview  │    │ Download             │
└─────────────────┘    └──────────────────────┘    └─────────────────────┘    └──────────────────────┘

1. **Create an Account & Sign In:** Users register or log in via JWT-authenticated routes (`ProtectedRoute`) to manage their personal dashboard and portfolios.
2. **Import Data Effortlessly:**
   - **Smart CV Parsing:** Upload a `PDF`, `DOCX`, or `TXT` resume. The app extracts raw text directly in the browser and uses Google Gemini AI to populate personal details, bio, skills, projects, experience, education, and social links.
   - **GitHub Integration:** Enter a GitHub username to fetch public repositories and detected programming languages automatically via the GitHub REST API.
3. **Refine with AI & Live Preview:** Use field-level AI writing buttons (`AIFilledButton`) to generate or polish bios, job titles, skills, and project/experience descriptions while watching updates render instantly in the **Live Preview** panel.
4. **Publish, Share & Export:** Save portfolios to the backend, share a dedicated public URL (`/portfolio/:id`), or download a formatted PDF version with one click.

---

## ✨ Key Features

- **📄 Browser-Based CV Extraction & AI Auto-Fill:** Supports `.pdf` (`pdfjs-dist`), `.docx` (`mammoth`), and `.txt` files, structuring extracted text into ready-to-edit portfolio sections via `@google/genai` with automatic model fallback and retry handling.
- **🤖 Field-by-Field AI Writing Assistant:** Contextual AI suggestions tailored for `title`, `about`, `skills`, `project_description`, and `experience_description` — supporting both English and Arabic inputs without fabricating facts.
- **🐙 GitHub Repository & Language Importer:** Fetches up to 30 recently updated public repositories and detects repository languages via the GitHub API.
- **🖥️ Real-Time Live Preview:** Side-by-side live rendering of profile photo, bio, skills, projects, experience, education, and social links as you edit.
- **🌓 Persistent Dark & Light Theme:** Global theme toggle persisted in `localStorage`.
- **🛡️ Strict Schema Validation:** Client-side form validation powered by `react-hook-form` and `zod` for URLs, character limits, projects, experience, and education entries.
- **📤 Public Portfolio Sharing & PDF Export:** Dedicated public view page (`/portfolio/:id`) with one-click link copying and client-side PDF generation via `html2pdf.js`.
- **📊 Personal Portfolio Dashboard:** Manage multiple portfolios, view stats, copy share links, export PDFs, or delete portfolios from `/ProfilePage`.

---

## 🛠️ Tech Stack & Libraries

### Core & Routing
- **React (`^19.3.1`)** & **React DOM (`^19.3.1`)** — Component-based UI architecture
- **Vite (`^8.3.4`)** — Fast development server and production bundler
- **React Router DOM (`^7.18.7`)** — Client-side routing and protected routes

### AI, Document Parsing & APIs
- **Google GenAI SDK (`@google/genai` `^3.7.0`)** — CV insight extraction and field-level AI copywriting
- **PDF.js (`pdfjs-dist` `^6.5.438`)** — Client-side PDF text extraction
- **Mammoth (`mammoth` `^1.13.1`)** — Client-side `.docx` text extraction
- **Axios (`^1.22.0`)** & **Fetch API** — REST API communication with the backend and GitHub API

### Forms, State & Validation
- **React Hook Form (`^7.92.0`)** & **`@hookform/resolvers` (`^7.0.10`)** — Performant form state management
- **Zod (`^4.6.7`)** — Schema-based form validation
- **Redux Toolkit (`@reduxjs/toolkit` `^2.16.0`)** & **React Redux (`^9.3.1`)** — Application state tooling

### UI, Styling & Export
- **Bootstrap (`^5.3.9`)**, **Bootstrap Icons (`^1.13.2`)** & **Font Awesome (`^7.3.1`)** — Responsive layout and iconography
- **CSS Modules & Custom CSS** — Scoped component styling with dark/light CSS variables
- **html2pdf.js (`^0.14.0`)** — Exporting portfolios into downloadable PDF documents
- **React Toastify (`^11.2.0`)** — User feedback notifications

---

## 🚀 Installation & Local Setup

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (included with Node.js)

### Step-by-Step Guide

1. **Clone the repository:**
   git clone https://github.com/salsabila-adel/DEPI_GP_R5.git
   cd DEPI_GP_R5
   *(If the project files are nested inside `PortfolioGenie-main`, navigate into it: `cd PortfolioGenie-main`)*

2. **Install all dependencies:**
   npm install

3. **Configure environment variables:**
   Create a `.env` file in the root directory of the project (next to `package.json`) and add your keys (see [Environment Variables](#-environment-variables)).

4. **Run the development server:**
   npm run dev
   Open the local URL shown in the terminal (usually `http://localhost:5173`).

5. **Available Scripts:**
   - `npm run dev` — Starts the Vite development server with HMR
   - `npm run build` — Builds the optimized production bundle into `dist/`
   - `npm run preview` — Previews the production build locally
   - `npm run lint` — Runs ESLint across the codebase

---

## 🔐 Environment Variables

Create a `.env` file in the project root with the following variables:

VITE_GEMINI_API_KEY=your_google_gemini_api_key_here
VITE_API_BASE_URL=[https://backend-mariam-485b.vercel.app](https://backend-mariam-485b.vercel.app)

> **Note:** Never commit your `.env` file or API keys to GitHub. Ensure `.env` is listed in `.gitignore`.

---

## 🌐 Deployment

This project is pre-configured for **Vercel** via `vercel.json` (which handles client-side React Router rewrites to `/index.html`):

1. Push your code to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Add `VITE_GEMINI_API_KEY` (and `VITE_API_BASE_URL` if needed) in **Project Settings → Environment Variables**.
4. Set the build command to `npm run build` and output directory to `dist`, then deploy.

---

## 👩‍💻 Team Members

- **Salsabil Adel**
- **Menna Allah AbdelKader**
- **Malak Sherif**
- **Mariam Wagih**
- **Hager Ahmed**

---

<div align="center">
  Built with ❤️ by the <strong>PortfolioGenie</strong> Team — DEPI Graduation Project
</div>
