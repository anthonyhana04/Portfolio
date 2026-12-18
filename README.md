# Portfolio

Built with [Astro](https://astro.build). It outputs plain static HTML with no JavaScript.

## Run it

```bash
npm install      # first time only
npm run dev      # http://localhost:4321, live-reloads as you edit; Ctrl+C to stop
npm run build    # production build into dist/
npm run deploy   # build + publish dist/ to the gh-pages branch (replaces the live site!)
```

## Where things are

```
src/data.ts                  all content: jobs, research, social links, "Things that interest me" lists
src/pages/                   one file per page
  index.astro                  /             greeting + portrait
  experience.astro             /experience/  work timeline + research papers
  about.astro                  /about/       about me + "Now" + links to the interest lists
  interests/[slug].astro       /interests/<slug>/  one page per interest list (media, articles)
  blog/index.astro             /blog/        list of posts by year, with tag filter
  blog/[...id].astro           /blog/<name>/ one post
src/content/blog/            your blog posts, one Markdown file each (see _template.md)
src/content.config.ts        the fields a post can have
src/blog.ts                  helpers shared by the blog pages (published posts, newest first)
src/icons.ts                 SVG icons for the social links
src/layouts/Base.astro       header (nav, light/dark toggle, phone menu) and footer
src/components/              Timeline, Papers
src/styles/global.css        colours for both themes (top of file) and site-wide styles
src/assets/                  images; Astro resizes and converts them to WebP at build time
public/                      copied as-is: resume.pdf, favicon.ico, CNAME
```

## Common edits

- **Write a blog post:** copy `src/content/blog/_template.md` to e.g. `src/content/blog/my-post.md`
  (the file name becomes `/blog/my-post/`), fill in the title and date, and write Markdown below the `---`.
  Keep `draft: true` while writing: drafts show in `npm run dev` but not on the live site.
  For a post published elsewhere (Medium etc.), set `href:` and leave the body empty.
- **Add a job or paper:** add an object to the matching list in `src/data.ts`.
  The research list has a commented example. While it's empty, the page shows "Nothing here yet".
- **New logo:** drop it in `src/assets/`, `import` it at the top of `src/data.ts`, use it in a list.
- **Add something to Media or Articles:** add an item to the matching group in `interests` in `src/data.ts`
  (`title`, `href`, `by`, `year`; `where` for a university or venue). A new `heading` group becomes a new section,
  and `related: { label, href }` adds a second link after an item.
- **"Now" section:** edit it (and its "Last updated" date) in `src/pages/about.astro`.
- **Update the resume:** replace `public/resume.pdf`.
- **Change colours:** edit the variables at the top of `src/styles/global.css` (light and dark).
