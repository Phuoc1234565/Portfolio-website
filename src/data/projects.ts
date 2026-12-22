import catalog from './catalog.json'

export interface Project {
  slug: string
  title: string
  category: 'Web' | 'Android' | 'Game' | 'Khác'
  summary: string
  role: string
  stack: string[]
  highlights: string[]
  cover?: string
  coverAlt?: string
  coverLabel?: string
  phoneCover?: string
  gallery?: { src: string; caption: string; width?: number; height?: number; mobile?: boolean; group?: string; original?: string }[]
  repoUrl?: string
  video?: { src: string; label: string; poster?: string; subs?: string; credits?: string }
  demoUrl?: string
  demoLabel?: string
  appUrl?: string
  demoNote?: string
  featured: boolean
  caseStudy?: { title: string; body: string }[]
}

export const projects = catalog as Project[]
