# Hi, I’m David 👋

**Senior Software Engineer · El Salvador**

I build software that makes complex things easier to use. Over the past 10+ years, I’ve worked on digital banking platforms, enterprise applications, and the integrations that bring them together.

This repository is home to my personal website: a place to get to know me, explore my work, and find my resume. It’s built with Angular, with a minimal design and a few thoughtful interactions.

[LinkedIn](https://www.linkedin.com/in/david-maza-0a698a195/) · [GitHub](https://github.com/JoseDMV) · [Email me](mailto:josedavid_maza@hotmail.com)

## A little about me

My main focus is **Angular, TypeScript, and frontend architecture**. I enjoy building reusable components, working with Micro Frontends, and creating interfaces that are accessible and easy to maintain. My full-stack background includes C#, .NET, PHP, and relational databases.

I’ve spent more than five years working in digital banking, collaborating with US-based teams on banking features, design systems, authentication, and platform modernization. Before that, I built systems for workforce management, recruitment, inventory, and financial operations.

I speak English and Spanish, value clear communication and shared ownership, and like finding practical ways to improve how software is built. I’m also continuing to learn about applied AI and LLM integrations.

## My resume

You can download my CV in either language:

- [English resume (PDF)](public/resume-david-maza-en.pdf)
- [Currículum en español (PDF)](public/resume-david-maza-es.pdf)

These are the same PDFs available on the website.

## Around the website

The page brings together my technical skills, career timeline, selected projects, education, and contact details. Skills appear near the top so it’s easy to see where I can help.

- **English and Spanish**, with English as the default and a language switch that remembers your choice.
- **Dark and light themes**, with a saved preference.
- **Filterable projects** and expandable details about my contributions.
- **An interactive career timeline**, including the relationship between my Cloudsa role and TreXis assignment.
- **Responsive layouts**, keyboard-friendly navigation, and support for reduced motion.
- **Original illustrations**, including the modular architecture graphic in the introduction.

The enterprise project visuals are concept illustrations. The descriptions summarize my contributions; they don’t include employer source code or private product access.

## Run it locally

Use Node.js **22.19.0**, as specified in [`.nvmrc`](.nvmrc). If you use nvm:

```sh
nvm use
npm ci
npm start
```

Open the local URL printed in the terminal. Everything runs from the repository root; no backend or API keys are needed.

| Command | What it does |
| --- | --- |
| `npm start` | Starts the local development server |
| `npm run check` | Checks TypeScript |
| `npm run build` | Creates the production website in `dist/` |

## Keeping things up to date

| File | What lives there |
| --- | --- |
| [`src/app/core/data/portfolio.ts`](src/app/core/data/portfolio.ts) | Experience, projects, technical skills, and areas of expertise |
| [`src/app/core/data/profile.ts`](src/app/core/data/profile.ts) | Email address, social profiles, and resume links |
| [`src/app/core/i18n/translations.ts`](src/app/core/i18n/translations.ts) | Spanish translations; English is the source language |
| [`src/app/app.html`](src/app/app.html) | Page composition and section order |
| [`src/app/layout/`](src/app/layout/) | Header, footer, and language and theme controls |
| [`src/app/sections/`](src/app/sections/) | Individual page sections and their smaller components |
| [`src/app/shared/`](src/app/shared/) | Reusable icons, headings, tags, dialogs, wordmark, and social links |
| [`src/app/core/services/`](src/app/core/services/) | Language, theme, active navigation, and shared resume state |
| [`src/app/sections/hero/components/architecture.ts`](src/app/sections/hero/components/architecture.ts) | The animated architecture illustration |
| [`src/styles.css`](src/styles.css) | Layout, typography, colors, and responsive styles |
| [`public/`](public/) | Résumé PDFs and favicon |

To update a resume, replace its PDF in `public/` using the same filename, then rebuild. The download links will keep working.

`App` only brings the page together. Each section owns its own interactions: skills select a category, experience expands a timeline entry, and projects filter and open details. Smaller components receive typed inputs and emit events; the services in `core/` handle preferences and state shared across sections.

The section and UI components use the existing HTML elements as their hosts—for example, `<section appSkills>` and `<button appProjectCard>`. That keeps the page’s semantic structure, CSS selectors, and layout intact without extra wrappers. The visual styles remain in `src/styles.css`.

The production output is a static website and can be served from `dist/`. For GitHub Pages under a repository subpath, set the base path when building:

```sh
npm run build -- --base-href /YOUR-REPOSITORY/
```

For a root domain or a `username.github.io` site, use the regular `npm run build` command.

## Say hello

If you’d like to talk about frontend architecture, enterprise software, or a project we could work on together, [send me a message](mailto:josedavid_maza@hotmail.com). I’d be happy to hear from you.

---
