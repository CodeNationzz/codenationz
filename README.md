# CodeNationz Enterprise — Full-Stack Web Developer Portfolio

A modern, responsive, and custom-designed portfolio website built for **CodeNationz Enterprise**.

---

## 🚀 Overview

- **Brand:** CodeNationz Enterprise
- **Role:** Full-Stack Web Developer & Founder
- **Stack:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Canvas Confetti
- **Target Backend Demonstrated:** PHP 8+, MySQL, PDO Prepared Statements, RESTful Patterns, Relational Database Modeling
- **Location:** `C:\Users\G.E. Gadgets\.gemini\antigravity\scratch\codenationz-portfolio`

---

## ✨ Features & Architecture

1. **Brand Identity & Dark Theme Aesthetic:**
   - Default dark theme palette (#0B0F0E primary background, #111816 cards, #173F35 brand green, #22C55E accent green, #F5F7F5 primary text, #A3ADA7 secondary text).
   - Modern typography using **Inter** and **JetBrains Mono**.

2. **Hero Section:**
   - Small introductory label: `"FULL-STACK WEB DEVELOPER • CODENATIONZ ENTERPRISE"`
   - Main heading: `"I Build Digital Experiences That Work."`
   - Interactive Developer Terminal with tab switcher (`stack.json`, `philosophy.ts`, `pipeline.sh`) and one-click copy.
   - Professional Profile Card placeholder with clear customization points.

3. **About Me Section:**
   - Exact brand story and mission statement: `"More Than Just Code."`
   - 4 Core Engineering Principles (Clean Architecture, User-Centered Design, Robust Security, Practical Business Impact).
   - Developer Workspace visual showcasing clean code and maintainability.

4. **Technical Skills (Categorized & Progress-Bar Free):**
   - **Frontend Development:** HTML5, CSS3, JavaScript, Responsive Web Design, UI Implementation.
   - **Backend Development:** PHP, MySQL, Database Design, CRUD Application Development, Authentication and Authorization, Server-Side Validation.
   - **Tools and Technologies:** Visual Studio Code, Git, GitHub, XAMPP, Cloudinary, Payment Integration Concepts (Paystack/Flutterwave).

5. **Featured Projects Showcase:**
   - **China-to-Nigeria E-Commerce Platform:** 1688 product sourcing pipeline, dynamic RMB/CNY to NGN pricing engine, Cloudinary CDN integration, multi-stage order tracking. Marked as *In Development*.
   - **Case Tracking Information System:** Academic final-year project at Tiger Base, Owerri, Imo State. Interactive tracking number search lookup (`TB-2024-0891` & `TB-2024-1042`), database query inspector, and audit trail.
   - **Business Management Web Solutions:** Enterprise administrative dashboard with role-based access control (RBAC), interactive CRUD filters, and ACID compliance metrics.
   - **Reusable Project Card & Project Modal:** Detailed architecture notes, feature lists, and technical specifications.

6. **Services (7 Core Offerings):**
   - Business Websites, E-Commerce Development, Custom Web Applications, Admin Dashboards & Management Systems, Database-Driven Systems, Website Redesign & Optimization, Web Development Training.

7. **Teaching Academy Section:**
   - `"Building the Next Generation of Developers."`
   - 6 structured learning modules covering HTML, CSS, JavaScript, Frontend, Backend, and Project-based mentorship.

8. **Development Process (6-Step Pipeline):**
   - Discovery → Planning → Design → Development → Testing → Delivery.

9. **Contact Section:**
   - Client-side validated form (Name, Email, Project Type, Budget, Message).
   - Honeypot anti-spam protection.
   - Saves submissions locally (`localStorage`) and provides a verified submission receipt with reference ID.
   - Quick forward to WhatsApp and copy summary buttons.
   - Direct links for WhatsApp, Email, GitHub, and Facebook.

10. **Footer:**
    - Navigation links, social links, dynamic current year copyright, and back-to-top button.

---

## 🛠️ How to Customize Your Details

All customizable settings are centralized in a single file:
👉 **[`src/config/siteConfig.ts`](src/config/siteConfig.ts)**

### 1. Update Contact Information & Social Links:
Open `src/config/siteConfig.ts` and update the `contactInfo` object:
```ts
contactInfo: {
  email: "your-actual-email@example.com",
  whatsapp: "+2348012345678",
  whatsappUrl: "https://wa.me/2348012345678?text=Hello%20CodeNationz...",
  githubUrl: "https://github.com/your-username",
  facebookUrl: "https://facebook.com/your-page",
  location: "Nigeria",
}
```

### 2. Replace the Profile Picture:
Place your photo in `src/assets/profile.jpg` or update the portrait card in `src/components/hero/HeroSection.tsx`.

### 3. Add Project Links:
Once your projects are deployed or published to GitHub, add `liveDemoUrl` and `githubUrl` in `src/config/siteConfig.ts`.

---

## 🏃 Running the Project Locally

```bash
# Navigate to the project directory
cd codenationz-portfolio

# Install dependencies (if not already installed)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🌐 Deployment Instructions

### Deploy to Vercel or Netlify:
1. Push this repository to your GitHub account (`git remote add origin <repo-url> && git push -u origin master`).
2. Connect your GitHub repository to [Vercel](https://vercel.com) or [Netlify](https://netlify.com).
3. Build command: `npm run build`
4. Output directory: `dist`
5. The site will deploy instantly with global CDN acceleration and SSL.
