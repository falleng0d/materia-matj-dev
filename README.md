# matj.dev

Mateus Junior’s portfolio, project archive, and blog. Built with Astro and Bun. The interface uses [Materia UI](https://github.com/bruceblay/materia-ui) for its Classic Blue windows, command menus, pixel font, and optional menu sounds.

## Run locally

Use Node.js 24 and the Bun version in `package.json`.

```sh
bun install --frozen-lockfile
bun run dev
```

`bun run build` generates static pages in `dist/`. Use `bun run preview` to serve the production build.

## Edit the site

- Projects live in `src/data/projects.ts`. Set `added` to the date a project joined the portfolio to position it in the latest-projects list. Set the featured project by slug.
- Add a Markdown file in `src/content/posts/` to publish a blog post. Its filename becomes its URL. The frontmatter contains `title`, `description`, `category`, and `published`. Mark a post with `featured: true` to promote it on the homepage. If several are marked, the newest wins.
- The workstation component and its three programs are in `src/components/Workstation.astro` and `src/lib/workstation.ts`. The Code tab displays the source of `src/components/ProgramMenu.tsx`.

## GitHub Pages

[Open the live portfolio](https://falleng0d.github.io/materia-matj-dev/).

GitHub Pages serves the root of the `gh-pages` branch. Pull requests run the Astro build. On a push to `main`, the workflow copies the built files to `gh-pages` and requests publication. To publish again, run **Build and publish portfolio** from the Actions tab.

The workflow derives the project-site URL from the repository owner and name. If you connect a custom domain, set the Actions repository variable `PAGES_URL` to its full URL for navigation, canonical URLs, and assets. To reproduce a project-site build locally:

```sh
PAGES_URL=https://falleng0d.github.io/materia-matj-dev/ bun run build
```
