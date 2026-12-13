// All of the site's content. Edit this file to add jobs or research.
// Images live in src/assets/: import them here and Astro resizes and optimizes them.

import type { ImageMetadata } from 'astro'
import { github, linkedin } from './icons'

import kroll from './assets/logos/kroll.jpeg'
import ltv from './assets/logos/ltvai.jpeg'
import msc from './assets/logos/msc.jpg'
import mcmaster from './assets/logos/mcmaster.png'


import profilePhoto from './assets/profile.jpg'

export const site = {
  name: 'Anthony Hana',
  description: 'Anthony Hana: software engineer studying math and computer science at McMaster University.',
  email: 'anthonyhana04@gmail.com',
  resume: '/resume.pdf', // public/resume.pdf
}

export interface Social {
  label: string
  handle: string
  href: string
  /** SVG path for a 24×24 viewBox (see src/icons.ts). */
  icon: string
}

/** Shown in the footer of every page. */
export const socials: Social[] = [
  { label: 'GitHub', handle: 'anthonyhana04', href: 'https://github.com/anthonyhana04', icon: github },
  { label: 'LinkedIn', handle: 'anthony-hana', href: 'https://linkedin.com/in/anthony-hana-797a3a208/', icon: linkedin },
]

export const portrait = {
  image: profilePhoto,
  caption: "that's me ✿",
}

/** One row in the experience timeline. */
export interface Entry {
  title: string
  org: string
  orgHref?: string
  /** Square-ish logo, shown at 20×20. Leave out to show the org's first letter instead. */
  logo?: ImageMetadata
  dates: string
  description: string
}

export const experience: Entry[] = [
  {
    title: 'Data Engineer Intern',
    org: 'Kroll',
    orgHref: 'https://www.kroll.com/',
    logo: kroll,
    dates: 'Jun 2026 – Aug 2026',
    description: 'Unified client data and job monitoring on Databricks and Azure',
  },
  {
    title: 'Software Engineer Intern',
    org: 'LTV.ai',
    orgHref: 'https://ltv.ai/',
    logo: ltv,
    dates: 'Sep 2025 – May 2026',
    description: 'End-to-end engineering across infra, data, ML, and AI.',
  },
  {
    title: 'VP Software Architecture',
    org: 'McMaster Start Coding',
    orgHref: 'https://stablfoundation.org/',
    logo: msc,
    dates: 'Jun 2025 – Present',
    description: 'Leading the team behind Stabl.Rocks, used by 80,000+ students',
  },
]

/** Research roles, shown like the jobs above. */
export const research: Entry[] = [
  {
    title: 'Researcher',
    org: 'McMaster University (CASCADE)',
    logo: mcmaster,
    // CASCADE: McMaster's semiconductor project, Correlative Analysis of Semiconductors: Characterization from Atoms to Devices.
    // The link goes to McMaster's announcement of it.
    orgHref: 'https://news.mcmaster.ca/mcmaster-and-industry-partners-awarded-7-5m-to-lead-semiconductor-research/',
    dates: 'Starting Jan 2027',
    description: 'Building neural nets that dewarp electron microscope images of microchips, part of a $7.5M NSERC effort with TechInsights and Fibics to map chips from atoms to devices',
  },
]

/** A paper, preprint or write-up, shown as a small card. */
export interface Paper {
  title: string
  href?: string
  /** Your name is bolded automatically. */
  authors?: string
  /** Where and when, e.g. "McMaster University, 2026" or "arXiv preprint, 2026". */
  venue: string
}

// Empty for now, so the list is hidden. Add entries like:
// {
//   title: 'Paper or project title',
//   href: 'https://…',
//   authors: 'Anthony Hana, Supervisor Name',
//   venue: 'McMaster University, 2026',
// },
export const papers: Paper[] = []
