import { image } from "../lib/images";

const alexMorganPortfolioImage = image("Alex Morgan Portfolio Showcase.png");
const novaCartImage = image("Nova Cart_ Everyday Finds, Better Priced.png");
const vertexSolutionsImage = image("Vertex_ Mission-Critical Systems.png");
const skyPulseImage = image("SkyPulse Weather Companion Dashboard.png");
const auralisAiImage = image("Auralis AI Assistant Dashboard.png");
const formaImage = image("FORMA_ A Modern E-commerce Experience.png");
const nimbusImage = image("Nimbus Admin Dashboard Showcase.png");
const emberImage = image("Ember & Root Restaurant Showcase.png");
const orbitImage = image("Orbit AI_ Your Smart Chat Companion.png");
const wonderKidsImage = image("WonderKids_ Play, Learn & Explore.png");
const revlineImage = image("Revline Car Marketplace.png");

export const profile = {
  name: "Dhruv Zanzmera",
  role: "Senior Full-Stack Developer",
  company: "PixerFect Solutions LLP",
  email: "dhruvzanzmera01@gmail.com",
  github: "https://github.com/dhruvzanzmera",
  linkedin: "https://www.linkedin.com/in/dhruv-zanzmera-3a04062b0/",
};

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const fullStackProjects = [
  {
    title: "Auralis AI",
    image: auralisAiImage,
    liveUrl: "https://auralis-ai-chat-app-frontend.vercel.app/",
    summary: "A full-stack AI chatbot with secure user accounts, saved conversations, and an admin dashboard for managing users and usage.",
    tech: [
      { category: "Frontend", items: ["React", "Vite", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "Express.js"] },
      { category: "Database", items: ["MongoDB", "Mongoose"] },
      { category: "Authentication", items: ["JWT", "Cookies"] },
      { category: "AI engine", items: ["Groq API"] },
    ],
    features: [
      "User signup and login",
      "AI chat conversations",
      "Save chat history",
      "Rename and delete chats",
      "Admin dashboard",
      "User management and usage tracking",
    ],
  },
  {
    title: "Forma Store",
    image: formaImage,
    liveUrl: "https://forma-frontend-six.vercel.app/",
    summary: "A full-stack online store for discovering products, managing carts and addresses, and placing and tracking orders.",
    tech: [
      { category: "Frontend", items: ["React 19", "Vite", "Tailwind CSS", "React Router", "Axios"] },
      { category: "Backend", items: ["Node.js", "Express.js", "REST API"] },
      { category: "Database", items: ["MongoDB", "Mongoose"] },
      { category: "Authentication", items: ["JWT"] },
      { category: "Services", items: ["Cloudinary", "Nodemailer"] },
    ],
    features: [
      "Browse and search products",
      "Manage cart and addresses",
      "Place and track orders",
      "Admin product and category management",
      "Customer and order management",
    ],
  },
];

export const uiProjects = [
  {
    title: "Nimbus Admin Console",
    image: nimbusImage,
    liveUrl: "https://nimbus-admin-dashboard-lime.vercel.app/",
    summary: "A responsive admin dashboard prototype using mock data and client-side state, with reusable components for common management workflows.",
    highlights: ["React 19", "Vite", "React Router", "Tailwind CSS", "Mock data; no backend"],
  },
  {
    title: "Ember & Root Restaurant",
    image: emberImage,
    liveUrl: "https://ember-root-restaurant.vercel.app/",
    summary: "A restaurant website for browsing a wood-fired dining menu and making simulated online orders and reservations.",
    highlights: ["React 19", "Menu search and filters", "Cart and order flow", "Reservation modal", "Frontend-only interactions"],
  },
  {
    title: "Orbit Chat App",
    image: orbitImage,
    liveUrl: "https://orbit-chat-frontend.vercel.app/",
    summary: "A polished frontend-only chat app prototype with a responsive messaging dashboard and demo interactions powered by local state.",
    highlights: ["React 19", "React Router", "Tailwind CSS", "Chat and search UI", "No API or database"],
  },
];

export const frontendProjects = [
  {
    title: "Revline",
    image: revlineImage,
    liveUrl: "https://revline-car-marketplace.vercel.app/",
    summary: "A responsive pre-owned car marketplace for browsing, comparing, and selling certified used cars across Gujarat.",
    highlights: [
      "Search and filter cars by brand, budget, city, fuel, transmission, ownership, and price",
      "Grid and list views with shareable URL-based filters",
      "Detailed car pages with specifications, galleries, EMI estimates, and WhatsApp inquiries",
      "Car listing form with photo uploads and live preview",
      "Persistent wishlist using local storage",
      "Homepage with featured cars, testimonials, and brand browsing",
      "SEO metadata, structured data, sitemap, and robots.txt",
    ],
    tech: [
      { category: "Frontend", items: ["React 19", "Vite 8", "React Router 7"] },
      { category: "Styling & animation", items: ["Tailwind CSS 4", "Framer Motion"] },
      { category: "Icons & notifications", items: ["Lucide React", "React Toastify"] },
      { category: "Storage", items: ["LocalStorage"] },
    ],
  },
  {
    title: "WonderKids",
    image: wonderKidsImage,
    liveUrl: "https://wonderkids-gamma.vercel.app/",
    summary: "An interactive educational platform for children, with lessons, quizzes, stories, creative activities, and games that make learning fun.",
    highlights: [
      "Educational lessons across six subjects",
      "Interactive educational games and quizzes",
      "Read-aloud stories",
      "Drawing, coloring, and music activities",
      "User profiles and progress dashboard",
      "Stars, levels, and achievements",
    ],
    tech: [
      { category: "Frontend", items: ["React", "Vite", "React Router"] },
      { category: "Styling & animation", items: ["Tailwind CSS", "Framer Motion"] },
      { category: "Icons", items: ["Lucide React"] },
      { category: "Storage", items: ["LocalStorage"] },
      { category: "Language", items: ["JavaScript"] },
    ],
  },
  {
    title: "SkyPulse",
    image: skyPulseImage,
    liveUrl: "https://skypulse-weather-dashboard.onrender.com/",
    summary: "A responsive weather dashboard with live forecasts, air-quality insights, and location-aware city search.",
    highlights: ["HTML5", "Live weather & air quality", "City search", "Geolocation", "Responsive design"],
    tech: [
      { category: "Structure", items: ["HTML5"] },
      { category: "Styling", items: ["CSS3", "Responsive layout"] },
      { category: "Interactivity", items: ["Vanilla JavaScript", "Fetch API"] },
      { category: "Weather data", items: ["Open-Meteo forecast API", "Open-Meteo air quality API"] },
      { category: "Location", items: ["Open-Meteo geocoding", "OpenStreetMap Nominatim reverse geocoding", "Browser geolocation"] },
      { category: "Icons & typography", items: ["Font Awesome", "Google Fonts"] },
    ],
  },
  {
    title: "Alex Morgan Portfolio",
    image: alexMorganPortfolioImage,
    liveUrl: "https://alex-morgan-portfolio-one.vercel.app/",
    summary: "A motion-led portfolio concept that brings a developer’s work, experience, and services together in one polished experience.",
    highlights: ["HTML5", "Responsive design", "GSAP", "ScrollTrigger", "Vanilla JavaScript"],
    tech: [
      { category: "Structure", items: ["HTML5"] },
      { category: "Styling", items: ["CSS3", "Tailwind CSS (via CDN)"] },
      { category: "Interactivity", items: ["Vanilla JavaScript"] },
      { category: "Animations", items: ["GSAP", "ScrollTrigger"] },
      { category: "3D hover effect", items: ["Vanilla Tilt"] },
      { category: "Icons & fonts", items: ["Font Awesome", "Google Fonts (Inter)"] },
      {
        category: "Other",
        items: ["Responsive design", "Light/dark theme", "Reduced-motion support"],
      },
    ],
  },
  {
    title: "Nova Cart",
    image: novaCartImage,
    liveUrl: "https://nova-cart-phi.vercel.app/",
    summary: "A bright storefront concept for home, tech, fitness, and lifestyle finds, with hands-on shopping interactions throughout.",
    highlights: ["HTML5", "Product filters", "Cart & wishlist UI", "Responsive navigation", "Vanilla JavaScript"],
    tech: [
      { category: "Structure", items: ["HTML5"] },
      { category: "Styling", items: ["CSS3", "Tailwind CSS (via CDN)"] },
      { category: "Interactivity", items: ["Vanilla JavaScript"] },
      {
        category: "Animations",
        items: ["Scroll reveal with the Intersection Observer API"],
      },
      {
        category: "Icons & fonts",
        items: ["Font Awesome", "Google Fonts (Sora, Inter, JetBrains Mono)"],
      },
      {
        category: "Other",
        items: [
          "Responsive navigation",
          "Product filters",
          "Cart and wishlist UI",
          "Countdown timer",
          "Demo-only cart, wishlist, search, and newsletter interactions",
          "No backend",
        ],
      },
    ],
  },
  {
    title: "Vertex Solutions",
    image: vertexSolutionsImage,
    liveUrl: "https://vertex-solutions-theta.vercel.app/",
    summary: "A confident company landing page concept presenting cloud engineering and enterprise software services with animated visual detail.",
    highlights: ["HTML5", "Responsive layout", "CSS animations", "Service cards"],
    tech: [
      { category: "Structure", items: ["HTML5"] },
      { category: "Styling", items: ["CSS3 (written inside the HTML file)"] },
      { category: "Animations & effects", items: ["CSS animations and transitions"] },
      {
        category: "Icons & fonts",
        items: ["Font Awesome", "Google Fonts (Outfit, Plus Jakarta Sans, JetBrains Mono)"],
      },
      {
        category: "Other",
        items: [
          "Responsive layout",
          "Fixed navigation",
          "Animated graphics and service cards",
          "No build step or JavaScript framework",
        ],
      },
    ],
  },
];

export const processSteps = [
  {
    title: "Start with the why",
    text: "Understand the audience, the opportunity, and what a successful outcome should look like.",
  },
  {
    title: "Shape the direction",
    text: "Turn the brief into a considered structure, clear priorities, and a practical plan.",
  },
  {
    title: "Design, build, refine",
    text: "Bring the experience to life with purposeful interfaces and dependable functionality, refining the details along the way.",
  },
  {
    title: "Polish and deliver",
    text: "Review the details, interactions, and responsive experience before preparing the work for release.",
  },
];

export const stack = [
  {
    group: "Languages & Web Fundamentals",
    items: ["C", "C++", "HTML5", "CSS3", "JavaScript"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Bootstrap", "SCSS"],
  },
  {
    group: "Backend & Data",
    items: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    group: "Version Control",
    items: ["Git", "GitHub", "GitLab"],
  },
  {
    group: "Deployment",
    items: ["Vercel", "Render", "Netlify"],
  },
];

export const about = [
  "I’m Dhruv Zanzmera, a Senior Full-Stack Developer at PixerFect Solutions LLP.",
  "I work across frontend and backend development, bringing a product-minded perspective to the way web experiences are planned, built, and refined.",
];

export const experience = [
  {
    role: profile.role,
    company: profile.company,
    period: "Present",
    summary: "Working across frontend and backend development to shape considered, user-focused web experiences.",
    points: [],
  },
];