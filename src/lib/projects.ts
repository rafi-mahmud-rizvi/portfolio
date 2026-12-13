export type TProjectType = 'Client App' | 'Admin Panel'

export type TProject = {
  slug: string
  title: string
  type: TProjectType
  framework: 'Next.js' | 'Vite' | 'TanStack Start'
  summary: string
  description: string
  url: string
  techStack: string[]
  highlights: string[]
  image?: string
}

export const projects: TProject[] = [
  // {
  //   slug: 'comedicenter',
  //   title: 'CosMediCenter',
  //   type: 'Client App',
  //   framework: 'Next.js',
  //   summary:
  //     'Wellness and healthcare discovery platform covering cosmetic, aesthetic, dental, and nutrition services.',
  //   description:
  //     'CosMediCenter helps users explore cosmetic, aesthetic, dental, and nutrition services, compare affordable wellness plans, and discover verified providers through a responsive, conversion-focused web experience.',
  //   url: 'https://comedicenter.vercel.app',
  //   techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  //   highlights: [
  //     'Built multi-category service browsing and provider discovery flows',
  //     'Implemented responsive landing pages, plan comparison, and onboarding UI',
  //     'Structured reusable Next.js components with TypeScript and Tailwind CSS',
  //   ],
  // },
  // {
  //   slug: 'comedicenter-admin',
  //   title: 'CosMediCenter Admin Panel',
  //   type: 'Admin Panel',
  //   framework: 'Next.js',
  //   summary:
  //     'Operations dashboard for managing CosMediCenter healthcare providers, plans, and platform workflows.',
  //   description:
  //     'Internal administrative dashboard built for CosMediCenter staff to manage healthcare providers, service categories, pricing plans, and daily platform operations.',
  //   url: 'https://comedicenter-admin.vercel.app',
  //   techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  //   highlights: [
  //     'Developed authenticated admin sign-in and dashboard management views',
  //     'Structured reusable form and table components for daily operations',
  //     'Integrated REST API endpoints for provider and plan management',
  //   ],
  // },
  {
    slug: 'tepth-frontend',
    title: 'TEPTH — Exam Preparation & Testing House',
    type: 'Client App',
    framework: 'Next.js',
    summary:
      'Authorized test centre and exam preparation portal for IELTS, TOEFL iBT, PTE, and GRE.',
    description:
      'Student-facing web platform for The Exam Preparation & Testing House (TEPTH), enabling learners to explore IELTS, TOEFL iBT, PTE, and GRE programs, book exams, register for courses, and pay online.',
    url: 'https://education-center-frontend.vercel.app',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Built exam booking, course registration, and discount workflow UI',
      'Showcased testing centre facilities and student support channels',
      'Delivered mobile-first responsive layouts with Next.js and Tailwind CSS',
    ],
  },
  {
    slug: 'tepth-admin',
    title: 'TEPTH Admin',
    type: 'Admin Panel',
    framework: 'Vite',
    summary:
      'Admin dashboard for TEPTH to manage courses, mock test bookings, and exam details.',
    description:
      'Internal management portal for TEPTH administrators to handle mock test bookings, course listings, exam details, and student enrollment workflows.',
    url: 'https://educational-center-admin.vercel.app',
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Implemented mock test booking and exam detail management flows',
      'Connected dashboard views with backend REST APIs',
      'Built fast client-side admin views with React, Vite, and TypeScript',
    ],
  },
  {
    slug: 'quiz-management-users',
    title: 'Quiz Management (Users)',
    type: 'Client App',
    framework: 'TanStack Start',
    summary:
      'Interactive multilingual quiz platform built with TanStack Start, Query, and Store.',
    description:
      'Interactive multilingual quiz application for participants featuring SSR-ready routing, real-time state updates, answer validation, and submission tracking.',
    url: 'https://quiz-management-users.vercel.app',
    techStack: [
      'TanStack Start',
      'TanStack Query',
      'TanStack Store',
      'TypeScript',
      'Tailwind CSS',
    ],
    highlights: [
      'Built SSR-ready user flows using TanStack Start and TanStack Store',
      'Implemented quiz submission, localization, and result validation',
      'Managed server mutations and caching via TanStack Query',
    ],
  },
  {
    slug: 'quiz-management-admin',
    title: 'Quiz Management Admin',
    type: 'Admin Panel',
    framework: 'Vite',
    summary:
      'Dark-themed administrative portal for creating quizzes, questions, and reviewing submissions.',
    description:
      'Dark-mode admin dashboard designed for quiz organizers to author questions, manage quiz sets, and monitor user submissions.',
    url: 'https://quiz-management-admin.vercel.app',
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Created dark-mode admin UI for quiz and question bank management',
      'Built submission tracking and structured review screens',
      'Developed reusable UI workflows with React, Vite, and TypeScript',
    ],
  },
  {
    slug: 'firasa',
    title: 'FIRASA — AI Face Personality Score',
    type: 'Client App',
    framework: 'Next.js',
    summary:
      'AI-powered Big 5 personality analysis platform from a 5-second video upload or recording.',
    description:
      'Privacy-first AI personality analysis platform that evaluates Big 5 personality traits from a short 5-second video upload or live recording with automatic video deletion.',
    url: 'https://firasa.vercel.app',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Designed conversion-focused landing, sample result, and pricing flows',
      'Built video upload and recording entry points with privacy-first UX',
      'Implemented responsive pages using Next.js, TypeScript, and Tailwind CSS',
    ],
  },
  {
    slug: 'familj-admin',
    title: 'Familj Admin',
    type: 'Admin Panel',
    framework: 'Vite',
    summary:
      'Moderation and scheduling admin dashboard for managing weekly schedules and flagged content.',
    description:
      'Administrative dashboard built for managing weekly schedule entries, sorting workflows, and moderating flagged items efficiently.',
    url: 'https://familj-admin.vercel.app',
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Implemented weekly editing, sorting, and flagged-content review views',
      'Built clean, responsive admin controls with Vite, React, and TypeScript',
    ],
  },
  {
    slug: 'webblypen',
    title: 'Webblypen',
    type: 'Client App',
    framework: 'Next.js',
    summary:
      'Web application featuring authenticated user workflows with React Hook Form and TanStack Query.',
    description:
      'Frontend application implementing authenticated login, validation, and password recovery workflows powered by React Hook Form and TanStack Query.',
    url: 'https://webblypen-live.vercel.app',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'React Hook Form',
      'TanStack Query',
    ],
    highlights: [
      'Implemented login and password recovery flows with React Hook Form',
      'Integrated API mutations and state synchronization via TanStack Query',
    ],
  },
]
