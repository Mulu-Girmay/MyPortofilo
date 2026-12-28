export interface Project {
  title: string
  stack: string
  description: string
  explanation: string
  categories: string[]
  image?: string
  imageWidth?: number
  imageHeight?: number
  catalogOnly?: boolean
  live?: string
  source: string
}

export const projects: Project[] = [
  {
    title: 'SabawyanShop',
    stack: 'React 19, Redux Toolkit, Tailwind CSS 4, Node.js, Express, MongoDB, Socket.IO, JWT',
    description: 'An Ethiopian cultural marketplace for buying, date-based renting, and custom-ordering heritage clothing and crafts, with bilingual search, multi-seller checkout, real-time chat, and an admin console.',
    explanation: 'Built with a modular React 19 + Redux Toolkit frontend and an Express/MongoDB REST API with Socket.IO. Supports multi-variant cultural listings with English and Amharic search, ETB and diaspora currency display, multi-seller cart splitting with non-custodial payment proof confirmation, date-based rentals with availability calendars and deposit tracking, a 3-step custom commission workflow, contact-masked real-time messaging, and an admin console with seller verification and audit logs.',
    categories: ['full-stack'],
    catalogOnly: true,
    image: '/projects/sabawyanshop.jpg',
    imageWidth: 514,
    imageHeight: 1024,
    live: 'https://sabawyanshop.vercel.app/',
    source: 'https://github.com/Mulu-Girmay/SabawyanShop',
  },
  {
    title: 'worldGram',
    stack: 'React, Redux Toolkit, Node.js, Express, MongoDB, Socket.IO, JWT',
    description: 'A Telegram-style messaging app with private chats, group channels and real-time updates. Role-based access for group admins, deployed on Vercel and Render.',
    explanation: 'Full-stack real-time messaging platform built with React, Redux Toolkit, Node.js, Express, and MongoDB. Uses Socket.IO for instant private and group channel messaging alongside JWT authentication and role-based access control for group administrators.',
    categories: ['full-stack'],
    image: '/projects/worldgram.png',
    imageWidth: 649,
    imageHeight: 251,
    live: 'https://world-gram.vercel.app',
    source: 'https://github.com/Mulu-Girmay/worldGram',
  },
  {
    title: 'QuickReach',
    stack: 'React, Node.js, Express, MongoDB, Socket.IO, JWT',
    description: 'An emergency response system. Verified users send alerts and get real-time responses, with alert history stored behind a clean REST API.',
    explanation: 'Real-time emergency alert platform enabling verified users to dispatch alerts and receive live responses via Socket.IO. Backed by an Express and MongoDB REST API with JWT authentication and persistent alert history.',
    categories: ['full-stack'],
    image: '/projects/quickreach.png',
    imageWidth: 799,
    imageHeight: 484,
    live: 'https://quickreach-tawny.vercel.app',
    source: 'https://github.com/Mulu-Girmay/Quickreach',
  },
  {
    title: 'CodeReviewAI',
    stack: 'React, TypeScript, Vite, Node.js, Express, PostgreSQL, Prisma, OpenAI, Gemini',
    description: 'An AI-powered code review assistant that analyzes source files for security vulnerabilities, reliability issues, and code quality, then returns structured findings and suggested improvements.',
    explanation: 'A full-stack code review platform with a React and TypeScript frontend and a Node.js and Express backend. Its provider-independent AI gateway supports OpenAI, Google Gemini, and a mock provider, with retries and fallback handling. The interface supports pasted code and file uploads, configurable review settings, review history, and structured reports. The repository also includes PostgreSQL and Prisma integration, PWA support, and Docker-based deployment.',
    categories: ['full-stack', 'ai-integrated'],
    catalogOnly: true,
    image: '/projects/CodeReviewAI.png',
    imageWidth: 799,
    imageHeight: 484,
    source: 'https://github.com/Mulu-Girmay/CodeReviewAI',
  },
  {
    title: 'Kebu RMS',
    stack: 'React, TypeScript, REST APIs',
    description: 'A restaurant management system for day-to-day operations, built during my internship at SWENETX Technology.',
    explanation: 'Developed during a 3-month paid Software Engineering internship at SWENETX Technology in Addis Ababa. Covers day-to-day restaurant operations through a React and TypeScript frontend integrated with database-backed REST APIs, following GitLab and Agile workflows.',
    categories: ['frontend'],
    image: '/projects/kebu.jpg',
    imageWidth: 868,
    imageHeight: 573,
    live:'https://kebu-resturant.vercel.app/',
    source: 'https://github.com/Mulu-Girmay/kebu-rms-frontend',
  },
  {
    title: 'Legal Blog',
    stack: 'React, Vite, Express, MongoDB, Mongoose',
    description: 'A full-stack legal blog and Q&A platform.',
    explanation: 'Full-stack legal publishing and Q&A web application powered by a React and Vite frontend connected to an Express, MongoDB, and Mongoose backend for managing articles, questions, and responses.',
    categories: ['full-stack'],
    image: '/projects/legal-blog.png',
    imageWidth: 1024,
    imageHeight: 296,
    live:'https://blog-rouge-six-12.vercel.app/',
    source: 'https://github.com/Mulu-Girmay/Blog',
  },
  {
    title: 'CryptoMobileApp',
    stack: 'Flutter, Dart, REST API',
    description: 'A cross-platform Android and iOS app that shows live cryptocurrency prices from a public API.',
    explanation: 'Cross-platform mobile application written in Dart with Flutter for Android and iOS, fetching and displaying live cryptocurrency market prices from a public REST API.',
    categories: ['mobile'],
    image: '/projects/crypto.jpg',
    imageWidth: 472,
    imageHeight: 1024,
    source: 'https://github.com/Mulu-Girmay/CryptoMobileApp',
  },
  {
    title: 'Dr. Sol Portfolio',
    stack: 'Next.js 16, React 19, Tailwind CSS 4, TypeScript',
    description: 'A responsive portfolio site for a physician, with services, statistics, testimonials and an appointment form.',
    explanation: 'Responsive personal website built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4 for a physician, featuring dedicated sections for medical services, key statistics, patient testimonials, and an appointment inquiry form.',
    categories: ['frontend'],
    image: '/projects/dr-sol.jpg',
    imageWidth: 1024,
    imageHeight: 338,
    live:'https://doctor-solomon.vercel.app/',
    source: 'https://github.com/Mulu-Girmay/Dr-SolPortofolio',
  },
]
