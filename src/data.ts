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
  caption: "that's me",
}

/** One thing on an interests page, shown as "Title – Where, By (year)". */
export interface Favorite {
  title: string
  href?: string
  /** Where it's from, such as the university for a lecture. */
  where?: string
  /** Author, speaker or creator. */
  by?: string
  year?: number | string
  /** A second link shown after the entry, such as an author's later note on it. */
  related?: { label: string; href: string }
}

/**
 * "Things that interest me" on the About page, after andyrdt.com's "My favorite things".
 * Each list gets its own page at /interests/<slug>/. Fill in groups like this:
 *
 *   groups: [
 *     {
 *       heading: 'Books',
 *       items: [{ title: 'Gödel, Escher, Bach', href: 'https://…', by: 'Douglas Hofstadter', year: 1979 }],
 *     },
 *   ],
 */
export const interests: { slug: string; title: string; intro: string; groups: { heading?: string; items: Favorite[] }[] }[] = [
  {
    slug: 'media',
    title: 'Media',
    intro: 'Lectures, video essays, and other media I like.',
    groups: [
      {
        heading: 'Lectures',
        items: [
          { title: 'Chaos and Reductionism', href: 'https://www.youtube.com/watch?v=_njf8jwEGRo', where: 'Stanford', by: 'Robert Sapolsky', year: 2011 },
          { title: 'Quantum Mechanics', href: 'https://www.youtube.com/watch?v=uK2eFv7ne_Q&list=PLF366409F51FF3CA8', where: 'Yale', by: 'Ramamurti Shankar', year: 2011 },
        ],
      },
      {
        heading: 'Video essays',
        items: [
          { title: 'The Intelligence Paradox', href: 'https://www.youtube.com/watch?v=uJJckJQ4vTU', by: 'Hoog', year: 2026 },
          { title: 'What did Amodei see?', href: 'https://www.youtube.com/watch?v=ZhsWaYRjk0U', by: 'Hoog', year: 2026 },
          { title: 'Birds Do Not Sing in Caves', href: 'https://www.youtube.com/watch?v=zgXgkpu7pkg', by: 'Horses', year: 2024 },
          { title: 'The Surprising Secret of Synchronization', href: 'https://www.youtube.com/watch?v=t-_VPRCtiUg', by: 'Veritasium', year: 2021 },
        ],
      },
    ],
  },
  {
    slug: 'articles',
    title: 'Articles',
    intro: 'Articles, books, papers, and projects I keep coming back to.',
    groups: [
      {
        heading: 'Articles',
        items: [
          { title: 'The Hugging Face incident and the road ahead', href: 'https://openai.com/index/hugging-face-incident-and-the-road-ahead/', by: 'OpenAI', year: 2026 },
          { title: 'On the Navier–Stokes Millennium Prize Problem', href: 'https://openai.com/index/navier-stokes-solution/', by: 'OpenAI', year: 2026 },
          {
            title: 'Privacy and oversight are not mutually exclusive',
            href: 'https://institute.deepmind.com/essays/privacy-and-oversight-are-not-mutually-exclusive/',
            by: 'Maham, Dafoe & Trask',
            year: 2026,
          },
        ],
      },
      {
        heading: 'Books',
        items: [
          {
            title: 'Neural Networks and Deep Learning',
            href: 'https://mottosso.com/nnadl_site/chap1.html',
            by: 'Michael Nielsen',
            year: 2015,
            related: { label: "the author's 2026 note on taking it down", href: 'https://neuralnetworksanddeeplearning.com/' },
          },
        ],
      },
      {
        heading: 'Papers',
        items: [
          { title: 'Concrete Problems in AI Safety', href: 'https://research.google/pubs/concrete-problems-in-ai-safety/', by: 'Amodei et al.', year: 2016 },
        ],
      },
      {
        heading: 'Projects',
        items: [
          { title: 'AlphaGo', href: 'https://deepmind.google/research/alphago/', by: 'Google DeepMind', year: 2016 },
          { title: 'Voyager', href: 'https://science.nasa.gov/mission/voyager/', by: 'NASA', year: 1977 },
          { title: 'Deep Blue', href: 'https://www.ibm.com/history/deep-blue', by: 'IBM', year: 1997 },
        ],
      },
    ],
  },
]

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
