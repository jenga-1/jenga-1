export const PORTFOLIO = {
  identity: {
    name: "Jenga",
    username: "jenga-1",
    brand: "JENGA LABS",
    division: "EXPERIMENTAL SOFTWARE DIVISION",

    avatarUrl:
      "https://avatars.githubusercontent.com/u/317670033?s=400&u=7574e2be3e1df4f8fc98797630894e1e92cff350&v=4",

    location: "Unknown, Earth",

    role: "Software Developer",

    transition: {
      from: "Frontend Developer",
      to: "Full Stack Developer",
    },

    tagline: "I turn questionable ideas into working software.",

    bio: "Building digital things, breaking things, and automating boring stuff.",
  },

  navigation: [
    {
      label: "About",
      href: "#about",
    },
    {
      label: "Stack",
      href: "#stack",
    },
    {
      label: "Work",
      href: "#work",
    },
    {
      label: "Contact",
      href: "#contact",
    },
  ],

  hero: {
    bootCommand: "booting_jenga_os.exe",

    title: {
      firstLine: "JENGA //",
      secondLine: "SYSTEM ONLINE",
    },

    status: "SYSTEM ONLINE",

    actions: [
      {
        label: "VIEW PROJECTS",
        prefix: ">_",
        href: "#work",
        variant: "primary",
      },
      {
        label: "GITHUB",
        prefix: ">_",
        href: "https://github.com/jenga-1",
        variant: "secondary",
        external: true,
      },
    ],
  },

  github: {
    username: "jenga-1",

    profileUrl: "https://github.com/jenga-1",

    useLiveData: true,

    status: {
      label: "Online",
      type: "online",
    },

    showStats: true,

    stats: ["repositories", "followers", "stars", "following"],
  },

  tech: [
    {
      name: "HTML5",
      icon: "html5",
      color: "#E34F26",
    },
    {
      name: "CSS3",
      icon: "css3",
      color: "#1572B6",
    },
    {
      name: "JavaScript",
      icon: "javascript",
      color: "#F7DF1E",
    },
    {
      name: "TypeScript",
      icon: "typescript",
      color: "#3178C6",
    },
    {
      name: "React",
      icon: "react",
      color: "#61DAFB",
    },
    {
      name: "Next.js",
      icon: "nextjs",
      color: "#FFFFFF",
    },
    {
      name: "Tailwind CSS",
      icon: "tailwindcss",
      color: "#06B6D4",
    },
    {
      name: "Astro",
      icon: "astro",
      color: "#FF5D01",
    },
    {
      name: "NestJS",
      icon: "nestjs",
      color: "#E0234E",
    },
    {
      name: "Node.js",
      icon: "nodejs",
      color: "#339933",
    },
    {
      name: "PostgreSQL",
      icon: "postgresql",
      color: "#4169E1",
    },
    {
      name: "Prisma",
      icon: "prisma",
      color: "#7C3AED",
    },
    {
      name: "Docker",
      icon: "docker",
      color: "#2496ED",
    },
    {
      name: "Git",
      icon: "git",
      color: "#F05032",
    },
  ],

  projects: [
    {
      slug: "soundfy",

      name: "Soundfy",

      tagline:
        "A modern music experience built around continuous playback and fluid interfaces.",

      description:
        "Modern music experience with interactive playback, playlists and animated interfaces.",

      icon: "music",

      accent: "pink",

      featured: true,
      active: false,

      status: "development",

      year: "2026",

      role: "Full Stack Developer",

      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Zustand",
        "GSAP",
      ],

      links: {
        website: "",
        github: "",
      },

      overview: {
        heading: "MUSIC WITHOUT THE STATIC UI.",

        description:
          "Soundfy explores what a modern web music application can feel like when playback, navigation and motion are treated as one continuous experience.",
      },

      features: [
        {
          title: "Continuous Playback",
          description:
            "A persistent audio system keeps playback alive while navigating between sections.",
        },

        {
          title: "Library System",
          description:
            "Favorites, playlists, history and personal music collections are integrated into the application.",
        },

        {
          title: "Interactive Motion",
          description:
            "GSAP-powered motion is used selectively for transitions and playback feedback.",
        },

        {
          title: "Provider Architecture",
          description:
            "The data layer is designed so mock providers can be replaced by external music APIs.",
        },
      ],

      architecture: {
        heading: "ONE PLAYER. MANY STATES.",

        description:
          "Playback, navigation and personal music data share a persistent application state.",

        stages: [
          {
            label: "SOURCE",
            items: ["Music Provider"],
          },

          {
            label: "DATA",
            items: ["Catalog", "Search"],
          },

          {
            label: "PLAYER STATE",
            items: ["Queue", "Playback"],
          },

          {
            label: "LIBRARY",
            items: ["Favorites", "Playlists", "History"],
          },

          {
            label: "AUDIO",
            items: ["Audio Engine", "Media Session"],
          },
        ],
      },

      gallery: [
        {
          src: "/projects/soundfy/home.webp",
          alt: "Soundfy home interface",
        },

        {
          src: "/projects/soundfy/player.webp",
          alt: "Soundfy playback interface",
        },
      ],
    },
    {
      slug: "pelistream",

      name: "Pelistream",

      tagline:
        "A modular streaming platform built around providers, metadata and media resolution.",

      description:
        "Streaming platform with modular providers, content APIs and media playback architecture.",

      icon: "streaming",

      accent: "cyan",

      featured: true,
      active: true,

      status: "development",

      year: "2026",

      role: "Full Stack Developer",

      technologies: ["Next.js", "NestJS", "TypeScript", "TMDB"],

      links: {
        website: "",
        github: "",
      },

      overview: {
        heading: "CONTENT IN. STREAM OUT.",

        description:
          "Pelistream separates metadata, provider discovery and playback resolution so each part of the system can evolve independently.",
      },

      features: [
        {
          title: "Provider Architecture",
          description:
            "Playback providers are isolated behind replaceable interfaces.",
        },

        {
          title: "TMDB Metadata",
          description:
            "Titles, descriptions, posters and discovery data are handled independently from playback.",
        },

        {
          title: "NestJS API",
          description:
            "Backend modules separate catalog, search, providers and media resolution.",
        },

        {
          title: "Responsive Streaming UI",
          description:
            "The frontend adapts the cinematic interface across desktop, tablet and mobile.",
        },
      ],

      architecture: {
        heading: "FROM METADATA TO PLAYBACK.",

        description:
          "The system separates discovery, metadata and playback resolution into independent layers.",

        stages: [
          {
            label: "METADATA",
            items: ["TMDB"],
          },

          {
            label: "CONTENT API",
            items: ["Catalog", "Search"],
          },

          {
            label: "PROVIDERS",
            items: ["Playback Providers"],
          },

          {
            label: "MEDIA",
            items: ["Resolution", "Playback"],
          },

          {
            label: "CLIENT",
            items: ["Next.js", "Player UI"],
          },
        ],
      },

      gallery: [],
    },

    {
      slug: "nexo",

      name: "Nexo",

      tagline:
        "Local-first personal finance software designed to keep financial data under the user's control.",

      description:
        "Local-first finance system for accounts, budgets, goals and financial analysis.",

      icon: "finance",

      accent: "green",

      featured: true,
      active: false,

      status: "stable",

      year: "2026",

      role: "Full Stack Developer",

      technologies: ["Next.js", "TypeScript", "Zustand", "PWA"],

      links: {
        website: "",
        github: "",
      },

      overview: {
        heading: "YOUR FINANCES. YOUR DEVICE.",

        description:
          "Nexo is a local-first financial workspace for tracking accounts, budgets, goals, assets and business information without requiring cloud storage.",
      },

      features: [
        {
          title: "Local First",
          description:
            "Financial information remains stored locally with versioned persistence.",
        },

        {
          title: "Financial Engine",
          description:
            "Balances, budgets, net worth, cash flow and financial ratios are calculated from the same underlying data.",
        },

        {
          title: "PWA",
          description:
            "The application can be installed and used with offline support.",
        },

        {
          title: "Personal + Business",
          description:
            "Separate workspaces support both personal finances and small business operations.",
        },
      ],

      architecture: {
        heading: "DATA IN. DECISIONS OUT.",

        description:
          "Financial information flows from local persistence into a shared calculation engine that produces derived metrics and reports.",

        stages: [
          {
            label: "INPUT",
            items: ["Accounts", "Transactions"],
          },

          {
            label: "STORAGE",
            items: ["Local Store", "Versioned Data"],
          },

          {
            label: "ENGINE",
            items: ["Budgets", "Goals", "Cash Flow"],
          },

          {
            label: "METRICS",
            items: ["Net Worth", "Ratios"],
          },

          {
            label: "OUTPUT",
            items: ["Dashboard", "Reports"],
          },
        ],
      },

      gallery: [],
    },
  ],

  terminal: {
    user: "jenga",
    hostname: "jenga-labs",

    commands: [
      {
        command: "whoami",
        type: "result",
        output: ["Jenga // Full Stack Developer & Builder"],
      },

      {
        command: "status",
        type: "checklist",
        output: [
          "Building full-stack projects",
          "Experimenting with APIs",
          "Automating workflows",
          "Designing backend architecture",
        ],
      },

      {
        command: "uptime",
        type: "result",
        output: ["SYSTEM ONLINE"],
      },
    ],

    metrics: [
      {
        label: "CPU",
        value: "23%",
      },
      {
        label: "RAM",
        value: "38%",
      },
      {
        label: "NET",
        value: "1.2kb/s",
      },
      {
        label: "UPTIME",
        value: "ONLINE",
      },
    ],
  },

  contact: {
    eyebrow: "TRANSMISSION CHANNEL",

    title: "LET'S BUILD SOMETHING WEIRD.",

    description:
      "Have an idea, experiment or interesting project? Send a signal.",

    location: "Unknown, Earth",

    status: "CHANNEL OPEN",

    actions: [
      {
        label: "EMAIL",
        href: "mailto:jenga-00000001@gmail.com",
        icon: "mail",
        accent: "pink",
        external: false,
      },

      {
        label: "GITHUB",
        href: "https://github.com/jenga-1",
        icon: "github",
        accent: "cyan",
        external: true,
      },
    ],
  },

  commandCenter: {
    placeholder: "TYPE A COMMAND...",

    commands: [
      {
        id: "about",
        label: "About Jenga",
        description: "Identity // Profile",
        href: "#about",
        icon: "user",
        keywords: ["about", "jenga", "profile", "developer"],
        external: false,
      },

      {
        id: "projects",
        label: "Featured Projects",
        description: "Soundfy // Pelistream // Nexo",
        href: "#work",
        icon: "projects",
        keywords: ["projects", "work", "soundfy", "pelistream", "nexo"],
        external: false,
      },

      {
        id: "stack",
        label: "Tech Loadout",
        description: "Development arsenal",
        href: "#stack",
        icon: "stack",
        keywords: ["stack", "tech", "technologies", "skills"],
        external: false,
      },

      {
        id: "terminal",
        label: "Terminal",
        description: "JENGA_OS system status",
        href: "#terminal",
        icon: "terminal",
        keywords: ["terminal", "status", "system", "console"],
        external: false,
      },

      {
        id: "github",
        label: "GitHub",
        description: "@jenga-1",
        href: "https://github.com/jenga-1",
        icon: "github",
        keywords: ["github", "repository", "code", "source"],
        external: true,
      },

      {
        id: "contact",
        label: "Contact",
        description: "Open transmission channel",
        href: "#contact",
        icon: "contact",
        keywords: ["contact", "email", "message", "transmission"],
        external: false,
      },
    ],
  },

  footer: {
    signature: "CODE // CHAOS // BUILD // SHIP",

    brand: "JENGA LABS",

    division: "EXPERIMENTAL SOFTWARE DIVISION",

    messages: ["KEEP BUILDING", "KEEP SHIPPING", "STAY CURIOUS"],
  },
  systemTip: {
    eyebrow: "SYSTEM TRANSMISSION",

    title: "COMMAND CENTER AVAILABLE",

    description:
      "Access JENGA_OS navigation, projects, GitHub and system commands from anywhere.",

    shortcut: "CTRL / ⌘ + K",

    desktopHint: "Press CTRL / ⌘ + K anywhere to open the Command Center.",

    mobileHint: "Open the JENGA_OS Command Center.",

    primaryAction: "OPEN COMMAND CENTER",

    secondaryAction: "DISMISS",
  },
  boot: {
    command: "boot jenga.exe",

    phase: "LOADING CORE MODULES",

    title: "INITIALIZING...",

    readyLabel: "SYSTEM READY_",

    modules: [
      "UI MODULE",
      "GITHUB LINK",
      "PROJECT DATABASE",
      "COMMAND CENTER",
      "JENGA_OS",
    ],
  },
} as const;
