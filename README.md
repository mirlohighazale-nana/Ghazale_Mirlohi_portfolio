# Ghazale Mirlohi — portfolio

This English-language portfolio uses Next.js App Router, TypeScript, and plain CSS. It requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). About Me is part of the home page at `/#about`. The old `/about` address redirects there.

```sh
npm run build
npm start
```

## Editing

- [data/portfolio.ts](data/portfolio.ts) contains the homepage introduction, shared tagline, and optional portrait.
- [data/about.ts](data/about.ts) contains the About Me copy, category order, and illustration names.
- [data/skills.ts](data/skills.ts) contains the skill categories and tools. Logo files live in [public/tool-logos](public/tool-logos).
- [data/projects.ts](data/projects.ts) contains the gallery categories, project descriptions, links, and images. Original artwork lives in [public/projects](public/projects). Add the public repository URL to the portfolio project when it is available.
- [data/contact.ts](data/contact.ts) contains the contact links and email address.
- [components](components) contains the shared layout elements and project cards.
- [styles/globals.css](styles/globals.css) contains the color palette, typography, and responsive styles.

To add artwork, place the original in `public/projects/` and add its path, caption, alt text, width, and height in the project’s `images` array. The gallery fits artwork inside its frame, and the lightbox serves the original file.

The editorial cover uses local Spicy Sale, Piecah Demo, and DM Sans in [app/fonts](app/fonts). The bundled Spicy Sale terms permit personal and commercial use. Piecah Demo is licensed for personal use only. DM Sans uses the SIL Open Font License. The two display font binaries are ignored by Git because the supplied terms do not explicitly grant public redistribution. Use your licensed copies as `app/fonts/spicy-sale.otf` and `app/fonts/piecah-demo.otf` for a local build. Before a public release, confirm that the selected licenses cover both repository distribution and website embedding, or use approved replacements.

## Static export for GitHub Pages

The normal build uses the Next.js server. To build for a static host in PowerShell, run:

```powershell
$env:PORTFOLIO_STATIC_EXPORT = '1'
$env:NEXT_PUBLIC_BASE_PATH = '/repository-name'
npm run build
```

Serve `out/` at the matching path. For an account site or custom domain served from the root, leave `NEXT_PUBLIC_BASE_PATH` empty. The export serves images directly and includes a static redirect for `/about/`. CSS artwork and local fonts are bundled with the site's static assets. After clearing both variables, `npm run build` and `npm start` run the normal server build again.

After clearing the asset and font rights and choosing the destination repository, select **GitHub Actions** as the Pages publishing source. Run **Publish portfolio to GitHub Pages** from the Actions tab. The workflow derives the path from the actual Pages configuration, builds the export, and publishes it. The deployment job reports the live URL.

The [mascot illustrations](public/illustrations) were made with the built-in ImageGen tool as transparent watercolor and pencil vignettes. The prompts use the same white cat, pink cheeks and bow tie across seven activities shown on About Me. The decorative motif pairs a coffee cup with a stack of books.

The tool marks are served locally. Sources include Canva’s asset server, the Microsoft Office and Google product CDNs, [Lobe Icons](https://icons.lobehub.com/), and [Devicon](https://devicon.dev/).

Social brand marks come from [Font Awesome Free](https://github.com/FortAwesome/Font-Awesome/tree/6.7.2/svgs/brands). Brand trademarks belong to their respective owners.
