# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Portfolio content

- **Case studies** live in `src/content/work/*.md` and render at `/work/<slug>`. The home page and `/projects` list them as "selected work", ordered by `order`. Their images are in `public/work/<slug>/`.
- **Projects** in `src/content/projects/` appear as rows on the home page. A project with `caseStudy: "<slug>"` is covered by that case study, so it is left out of the home rows and still shown on `/projects`.
- **Résumé**: `src/data/resume.md` is the single source for the `/resume` page and for `public/maro-park-resume.pdf`. After editing it, re-render the PDF (the vault's `Professional/job-hunt/lib/resume.mjs render <in.md> <out.pdf>`) and keep it to two pages. It carries no phone number or email on purpose.
- **Link preview**: `public/og-image.png` (1200×630) is the default; a case study uses its cover.
