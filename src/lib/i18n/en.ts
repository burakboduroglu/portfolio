import type { Messages } from './types'

const en = {
  localeLabel: 'English',
  meta: {
    title: 'Burak Boduroğlu — Software Engineer',
    description:
      'Burak Boduroğlu — Software Engineer. Personal site featuring shipped applications, tools, technical articles, and developer profiles.',
  },
  nav: {
    languageAria: 'Language',
    themeAria: 'Theme',
    themeDark: 'Dark mode',
    themeLight: 'Light mode',
    mobileControlsAria: 'Appearance and language',
    close: 'Close',
  },
  hero: {
    photoAlt: 'Burak Boduroğlu',
    contactLinksAria: 'Contact links',
    connect: 'Connect',
    reachOut: 'Reach out',
  },
  profile: {
    intro:
      'I’m a software engineer. I like turning complex ideas into simple, useful products that people actually reach for. I’d rather be involved end to end, from addressing the problem to shipping the product. I work in small steps, pick the right tools for the job, and care about writing code that’s readable and easy to live with.',
    aiIntro: '',
    links: {
      email: 'Send email',
      linkedin: 'LinkedIn',
      devto: 'DEV.to',
      github: 'GitHub',
      substack: 'Substack',
      x: 'X',
      reddit: 'Reddit',
      youtube: 'YouTube',
      kick: 'Kick',
      figma: 'Figma',
      cursor: 'Cursor',
      gdev: 'Google Dev',
      microsoft: 'MS Learn',
      aws: 'AWS Builder',
      medium: 'Medium',
      npm: 'npm',
      huggingface: 'Hugging Face',
      higgsfield: 'Higgsfield',
      suno: 'Suno',
    },
  },
  categories: {
    macos: 'macOS Apps',
    web: 'Web Apps',
    developer: 'Developer Tools',
    cli: 'CLI Apps',
    productivity: 'Productivity',
  },
  apps: {
    title: 'Projects',
    sectionAria: 'Embedded apps showcase',
    navAria: 'Apps navigation',
    openNav: 'Open navigation',
    closeNav: 'Close navigation',
    searchPlaceholder: 'Search',
    searchAria: 'Search apps',
    discover: 'Discover',
    categoriesHeading: 'Categories',
    all: 'All',
    allApps: 'All Apps',
    featured: 'Featured',
    filterAria: 'Filter by category',
    searchResults: (query) => `Search results for "${query}"`,
    appCount: (count) => `${count} ${count === 1 ? 'app' : 'apps'}`,
    resultCount: (count) => `${count} ${count === 1 ? 'result' : 'results'}`,
    clearFilter: 'Clear filters',
    emptyTitle: 'No apps found',
    emptyBody: 'Try searching by app name, category, platform or language.',
    prevPage: 'Previous page',
    nextPage: 'Next page',
    pageOf: (current, total) => `Page ${current} of ${total}`,
    back: 'Back',
    viewOnGitHub: 'View on GitHub',
    preview: 'Preview',
    description: 'Description',
    viewDetails: 'Details',
    detailAria: (title) => `${title} project details`,
    openSite: 'Open site',
    install: 'Install',
    copyCommand: 'Copy command',
    commandCopied: 'Copied',
    documentation: 'Documentation',
    readmeFallback: 'This document has no translation yet — showing the English original.',
    readmeError: 'The document could not be loaded.',
    missingTitle: 'No such project',
    missingBody: 'The page you are looking for may have moved, or never existed.',
    backToProjects: 'Projects',
    screenshots: 'Screenshots',
    galleryAria: (title) => `${title} screenshots`,
    prevShot: 'Previous screenshot',
    nextShot: 'Next screenshot',
    shotOf: (current, total) => `${current} / ${total}`,
    showShot: (index) => `Show screenshot ${index}`,
    enlargeShot: 'View full size',
    closeShot: 'Close',
    stats: {
      stars: 'Stars',
      forks: 'Forks',
      price: 'Price',
      platform: 'Platform',
      language: 'Language',
    },
  },
  contact: {
    title: 'Let’s talk',
    intro:
      'I’m drawn to well-scoped products, practical AI-assisted engineering workflows, developer tools, and software that feels simple from the outside while staying solid underneath.',
    topics: [
      {
        title: 'Product and code, thought about together',
        bullets: [
          'I like working on products and internal tools that solve a real need and have a clear scope.',
          'I do my best work when I can think about the problem, the user and the technical solution all at once.',
        ],
      },
      {
        title: 'Small tools that pull their weight',
        bullets: [
          'MacShelf and .portkill are the sort of software I enjoy: tools that do one thing and do it well.',
          'If you’re building something that makes a developer’s or a team’s day easier, I’d love to hear about it.',
        ],
      },
      {
        title: 'AI is part of how I work',
        bullets: [
          'I think a lot about context engineering, agent workflows and code review.',
          'AI isn’t a substitute for thinking; it’s a tool that makes a good engineering process quicker.',
        ],
      },
      {
        title: 'I write about what I learn',
        bullets: [
          'I write about programming and software engineering on Substack and DEV.to.',
          'Whatever I pick up while building turns into notes I can come back to, and that might be useful to someone else too.',
        ],
      },
      {
        title: 'Drop me a line',
        bullets: [
          'Happy to talk about software, developer tools, AI, or whatever you’re building.',
          'The easiest way to reach me is by email: info@burakboduroglu.com.tr.',
        ],
      },
    ],
  },
  articles: {
    sectionAria: 'Articles and writing',
    title: 'Articles',
    readOnSubstack: 'Read on Substack',
  },
  developerProfiles: {
    sectionAria: 'Developer profiles and platforms',
    title: 'Developer Profiles & Communities',
    subtitle: 'My profiles across cloud, AI, coding, and design ecosystems.',
  },
  toast: {
    emailCopied: 'Email address copied to clipboard!',
  },
  footer: {
    shortcutTheme: 'theme',
    shortcutLang: 'language',
    crafted: (name) => ['Crafted with', `by ${name}`],
  },
  appCopy: {
    ratekit: {
      category: 'Backend / Billing',
      subtitle: 'Usage metering, pricing and prepaid billing',
      description:
        'An open-source usage metering and rating engine built with Java 21 and Spring Boot. Three services ingest usage events through Kafka, price them against versioned tariffs, deduct prepaid balances and generate monthly invoices in PostgreSQL. Idempotent processing prevents duplicate charges, with retries and a dead-letter topic for failed events.',
      stack: 'Java 21 / Spring Boot / Kafka / PostgreSQL',
      platform: 'Self-hosted',
      price: 'Free / Apache-2.0',
      action: 'View on GitHub',
      heroTitle: 'Turn usage events into priced charges.',
      heroText:
        'Meter usage, apply flat rates, graduated tiers or free quotas, and invoice each account monthly with exact decimal amounts.',
    },
    macshelf: {
      category: 'macOS App',
      subtitle: 'Clipboard shelf for the menu bar',
      description:
        'A native macOS menu bar app that keeps the text and images you copy — searchable, keyboard-first, no Dock icon and no account.',
      stack: 'Swift 6',
      platform: 'macOS 14+',
      price: 'Free',
      action: 'Get',
      heroTitle: 'Never lose what you copied.',
      heroText:
        'Press Cmd+Shift+V and a popover drops from the menu bar with your clipboard history — text and images, ready to put back.',
    },
    portkill: {
      category: 'CLI App',
      subtitle: 'Free a stuck TCP port with one command',
      description:
        'A CLI for macOS and Linux that finds the process holding a port and stops it. Preview with --dry-run, walk ranges, list what’s open, or open the same logic in a local web UI.',
      stack: 'TypeScript',
      platform: 'macOS / Linux',
      price: 'Free',
      action: 'Get',
      heroTitle: 'Find out what’s holding your port.',
      heroText:
        'See which process owns a port, preview before anything is signalled, then stop it — from the terminal or a local web UI.',
    },
    'office-web-icons': {
      category: 'CLI App',
      subtitle: "Real Office icons on Windows, without Office",
      description:
        "A zero-dependency Windows tool that gives .docx, .xlsx and .pptx files their Word, Excel and PowerPoint icons, adds Word, Excel and PowerPoint (Web) to the right-click New menu, and opens files in your browser. Per-user only, no installer, no admin rights.",
      stack: 'Rust',
      platform: 'Windows 10 / 11',
      price: 'Free',
      action: 'Get',
      heroTitle: "Office files that look like Office.",
      heroText:
        "One command registers the icons, the browser handler and the New-menu entries for the current user; uninstall removes every trace. Release builds ship with checksums and build provenance.",
    },
    penote: {
      category: 'CLI / DevTool',
      subtitle: 'Programming notes agents and humans can both read',
      description:
        'A Markdown library of Java, JavaScript, Python, SQL and MongoDB notes, browsed through a zero-dependency CLI, TUI or local web UI. AGENTS.md lets coding agents read and extend the same files.',
      stack: 'JavaScript',
      platform: 'CLI',
      price: 'Free',
      action: 'Get',
      heroTitle: 'Notes that read well to people and to agents.',
      heroText:
        'Java, JavaScript, Python, SQL and MongoDB notes in plain Markdown — open them from a terminal, a TUI or a browser, with no build step and no runtime dependencies.',
    },
    bdash: {
      category: 'SaaS',
      subtitle: 'Management platform for businesses',
      description:
        'Tezgahım pulls products, stock, costs, customers and orders into a single dashboard. It’s built to help businesses stay on top of the day-to-day without the usual clutter.',
      stack: 'TypeScript',
      platform: 'Web',
      price: 'Private',
      action: 'View',
      heroTitle: 'The whole business in one place.',
      heroText:
        'Tezgahım lets you keep an eye on day-to-day operations from a single web dashboard.',
    },
    'social-web': {
      category: 'Social Platform',
      subtitle: 'An invite-only home for conversations and communities',
      description:
        'A responsive social platform for sharing posts, replying to conversations, and finding people through community feeds. Rich posts support emoji, GIFs, and YouTube or Spotify previews.',
      stack: 'React / TanStack Router / Bun / Supabase',
      platform: 'Web',
      price: 'Invite only',
      action: 'View on GitHub',
      heroTitle: 'Conversations with a place to belong.',
      heroText:
        'An invite-only social space with focused feeds, community discovery, and a responsive interface built for desktop and mobile.',
    },
    skadi: {
      category: 'CLI / Self-hosted',
      subtitle: 'Subscription tracking that rides a PocketBase you already run',
      description:
        'Three migrations, two hook files and one static page copied into an existing PocketBase — no container, no second database, no extra port. Paste a link and the server resolves a name and a logo; charge dates roll forward on their own; totals are quoted in TRY, USD, EUR or GBP with stale rates labelled rather than hidden.',
      stack: 'JavaScript / PocketBase',
      platform: 'Self-hosted',
      price: 'Free',
      action: 'Get',
      heroTitle: 'Subscriptions on the server you already have.',
      heroText:
        'Skadi is not an application you deploy. It is a handful of files inside a PocketBase instance that is already running its own database, auth and backups.',
    },
    nors: {
      category: 'CLI / Self-hosted',
      subtitle: 'Personal ops notes on a PocketBase you already run',
      description:
        'One migration and one static page copied into an existing PocketBase — no container, no second database, no extra port. Notes live as cards under four kinds with Markdown and Mermaid rendering, drag-to-reorder, seed upserts and an unsaved-work guard.',
      stack: 'SolidJS / PocketBase',
      platform: 'Self-hosted',
      price: 'Free',
      action: 'Get',
      heroTitle: 'Ops notes on the server you already have.',
      heroText:
        'Nors is not an application you deploy. It is one migration and one static page inside a PocketBase instance that is already running its own database, auth and backups.',
    },
    dizey: {
      category: 'Web Page',
      subtitle: 'Website for a software studio',
      description:
        'The website for Dizey Yazılım, a small engineering team building web platforms, cloud infrastructure and data systems. It sets out what they do, how they work and how to get in touch.',
      stack: 'Web',
      platform: 'Browser',
      price: 'Free',
      action: 'View',
      heroTitle: 'Software that scales, infrastructure built properly.',
      heroText:
        'Dizey is the site of a small engineering team that takes software from the first idea through to production.',
    },
    portfolio: {
      category: 'Web Page',
      subtitle: 'The site you are looking at',
      description:
        'This site itself. One React app carrying three languages, a light and dark theme, and a page of its own for every project. No i18n library, no router, no CSS framework — all hand-written, and the source is open.',
      stack: 'React / TypeScript',
      platform: 'Browser',
      price: 'Open source',
      action: 'Open site',
      heroTitle: 'A calm personal site, built by hand.',
      heroText:
        'One page introducing who I am, how I work and the small products I ship — in three languages, with the dependency list kept short.',
    },
    alice: {
      category: 'Web Page',
      subtitle: 'Landing page for a wedding venue',
      description:
        'A website concept for a wedding venue, setting out the atmosphere, the services and the details that matter, without any fuss.',
      stack: 'Web',
      platform: 'Browser',
      price: 'Free',
      action: 'View',
      heroTitle: 'Let the venue speak for itself.',
      heroText:
        'Alice is a simple site concept built around the atmosphere and feel of a wedding venue.',
    },
    'betus-design': {
      category: 'Web Page',
      subtitle: 'Landing page for a handmade craft shop',
      description:
        'A website concept for a handmade workshop, showing off the products, the story behind them and the practical details.',
      stack: 'Web',
      platform: 'Browser',
      price: 'Free',
      action: 'View',
      heroTitle: 'Tell the story behind the work.',
      heroText:
        'Betus Design is a simple site concept built around the products and story of a handmade workshop.',
    },
    hezarfen: {
      category: 'Learning Platform',
      subtitle: 'School dashboard and learning portal',
      description:
        'The frontend of the Hezarfen campus and learning management system: a status dashboard plus role-scoped learning and school-management workflows in Turkish and English.',
      stack: 'SolidJS / TanStack Router / Tailwind',
      platform: 'Web',
      price: 'Team project',
      action: 'Open demo',
      heroTitle: 'A campus that runs in the browser.',
      heroText:
        'The school dashboard and learning portal for Hezarfen — courses, homework, exams and AI study tools behind role-scoped workflows.',
    },
  },
} satisfies Messages

export default en
