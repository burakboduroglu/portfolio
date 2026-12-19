export type AppId =
  | 'ratekit'
  | 'macshelf'
  | 'portkill'
  | 'penote'
  | 'skadi'
  | 'nors'
  | 'bdash'
  | 'social-web'
  | 'alice'
  | 'betus-design'
  | 'dizey'
  | 'portfolio'
  | 'hezarfen'
  | 'office-web-icons'

/** Language-independent structure — lives in src/lib/data/apps.ts */
export type AppMeta = {
  id: AppId
  categoryKey: string
  categoryKeys?: string[]
  /** Brand name, never translated ('.portkill', 'MacShelf') */
  title: string
  link: string
  repo?: string
  /**
   * Repo is a content source, not a public destination: `bun run readmes` may
   * read it with a token, but the site must not link to it (visitors get a 404)
   * or show its star counts.
   */
  repoPrivate?: boolean
  icon: string
  logoUrl?: string
  logoFit?: 'square' | 'wide'
  accent: string
  featured?: boolean
  /** Copy-paste install commands, shown on the detail page. Never translated. */
  install?: InstallCommand[]
}

export type InstallCommand = {
  /** Package manager name as it is written — 'Homebrew', 'bun' */
  manager: string
  command: string
}

/** Translated prose — lives in src/lib/i18n/{en,tr,de}.ts, keyed by AppId */
export type AppCopy = {
  category: string
  subtitle: string
  description: string
  stack: string
  platform: string
  price: string
  action: string
  heroTitle: string
  heroText: string
}

/** Star and fork counts, refreshed by `bun run sync`, never hand-written */
export type RepoStats = {
  stars: number
  forks: number
}

/** Merged at runtime by useApps() — the shape every component consumes */
export type AppCard = AppMeta & AppCopy & Partial<RepoStats>
