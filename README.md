# Eliab Erango - Professional Portfolio

Welcome to the source code for my professional portfolio website. This project is a modern, responsive, and interactive web application built to showcase my skills as a Senior Software Engineer specializing in Embedded Firmware and Full-Stack Web Development.

## 🚀 Technologies Used

This project leverages a modern "Digital Alchemy" tech stack:

- **[Next.js 15+](https://nextjs.org/)**: The React framework for the web, using the **App Router** for modern architecture and performance.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid, responsive, and beautiful UI design.
- **[Framer Motion](https://www.framer.com/motion/)**: A production-ready motion library for React, used for the complex animations (orbits, hover effects, entrance transitions).
- **[Lucide React](https://lucide.dev/)**: Beautiful, consistent icon set.
- **[TypeScript](https://www.typescriptlang.org/)**: For type safety and better developer experience.

## 📂 Project Structure

Here is an overview of the key directories and files:

```bash
portfolio/
├── app/                    # Next.js App Router directory
│   ├── globals.css         # Global styles using Tailwind directives & custom variables
│   ├── layout.tsx          # Root layout (HTML/Body, fonts, metadata)
│   └── page.tsx            # Main Homepage (assembles all sections)
│
├── components/             # Reusable UI Components
│   ├── Navbar.tsx          # Sticky navigation bar with Logo and Links
│   ├── ProcessOrbit.tsx    # "Ideate-Design-Code" rotating animation
│   ├── About.tsx           # "About Me" section
│   ├── Skills.tsx          # Technical skills grid
│   ├── Experience.tsx      # Professional history
│   ├── Education.tsx       # Educational background
│   ├── Projects.tsx        # Project showcase cards
│   └── Contact.tsx         # Footer & Contact information
│
├── public/                 # Static Assets
│   ├── logo.svg            # Custom SVG Logo (Transparent)
│   └── my-photo.png        # profile photo
│
└── package.json            # Project dependencies and scripts
```

## 🌟 Key Features

1.  **Digital Alchemy Theme**: A dark, premium aesthetic combining "Slate Black" backgrounds with "Cyan" (Tech) and "Gold" accents.
2.  **Interactive Animations**:
    *   **Mosaic Background**: Tiles glow and fade on hover.
    *   **Process Orbit**: A rotating solar-system style animation representing the software lifecycle.
    *   **Scroll Animations**: Sections fade in and slide up as you scroll.
3.  **Responsive Design**: Fully optimized for Mobile, Tablet, and Desktop.

## 🛠️ Getting Started

To run this project locally:

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Build for Production**:
    ```bash
    npm run build
    ```

---
© 2025 Eliab Erango. All rights reserved.
