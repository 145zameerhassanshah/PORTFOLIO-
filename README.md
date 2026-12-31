# Zameer Hassan Shah · Portfolio

Static React 18 + Vite site. No API keys, server, or database needed. Use Node 22.12+ or Node 24.

## Development

Use a fresh checkout of the redesigned branch. Older revisions have untrusted startup and Tailwind code. Never restore their init script or configuration. If old builds ran, investigate local and CI environments and rotate exposed credentials from a trusted machine.

    npm ci --ignore-scripts
    npm run dev
    npm run lint
    npm test
    npm run build
    npm run preview

Vercel uses the repository root, Vite preset, build command `npm run build` and output `dist`. Clear old build cache and check for project-level command overrides. Keep this frontend free of secrets. Check the canonical URL, social metadata, robots and sitemap when changing domains.

## Where to make changes

| Change | File or folder |
| --- | --- |
| Contact details and availability | src/data/profile.js |
| CV and avatar | public/Zameer_hassan_cv.pdf and public/portrait.png |
| Project details, links and tags | src/data/projects.js |
| First three featured projects | Order of entries in src/data/projects.js |
| Work history, education and skills | src/data/experience.js, education.js, skills.js |
| Data assembly | src/constants.js |
| Page order and props | src/App.jsx |
| Navigation and intro | src/components/Navbar and About |
| Project filters, artwork, modal | src/components/Work |
| Section heading | src/components/ui/Section.jsx |
| Contact and footer | src/components/Contact and Footer |
| Fonts, palette, controls, breakpoints | src/index.css |
| Hero, cards and timelines | src/styles/hero.css and sections.css |
| Metadata and schema | index.html |
| Static headers | vercel.json |

To integrate an API, keep the object shape exported by src/constants.js. Fetch and validate the response in a separate service and pass it to App via the data prop in src/main.jsx. Keep loading and error handling there. Use only public values in VITE_ variables. Validate outbound URLs and keep project IDs unique. New artwork is mapped by numeric ID in Artwork.jsx, with a fallback icon.

## Before release

Test at 320, 390, 768, 1024 and 1440px. Navigate with Tab, check the menu, filters, all project dialogs, Escape, CV download and contact destinations. Review claims and publication permissions for each project. The cards use illustrations. No private repositories or screenshots are required.
