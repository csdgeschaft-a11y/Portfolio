# Said Chekri · Portfolio

Personal portfolio of **Said Chekri**, a junior full-stack web developer in Meknès, Morocco, currently looking for an internship.

**Live site:** _add your Vercel link here_

## Features

- English and French, with a language switch
- Light and dark mode
- Portrait that changes on hover
- Animated flowing background and smooth scrolling
- Draggable tech stack chips
- Responsive on phone and desktop

## Pages

| Page | Content |
|------|---------|
| Home | Introduction, projects, contact |
| Projects | LearnOva and Hifd |
| About | Story, education, certifications, skills, stack |

## Featured projects

- **LearnOva** (in development): a platform where students discover, save, rate and share learning resources. Built with PHP and MySQL.
- **Hifd · حفظ** (coming soon): an app made to stay close to your loved ones.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, OGL (WebGL), Matter.js and Lenis.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To check that it builds for production:

```bash
npm run build
```

## Where to edit

| What | File |
|------|------|
| Introduction and photos | `components/hero/hero.tsx` |
| Projects | `components/projects/projects.tsx` |
| About text | `app/about/page.tsx` |
| Education and certificates | `components/about/education.tsx` |
| Skills | `components/about/skills.tsx` |
| Tech stack chips | `components/about/stack.tsx` |
| Email | `components/contact/contact-button.tsx` and `contact-card.tsx` |
| Site title and description | `lib/metadata.ts` |
| Images and video | `public/` |

Text in two languages is written like this:

```tsx
<T en="Hello" fr="Bonjour" />
```

## Deploy

Import this repository on [Vercel](https://vercel.com) and click **Deploy**. Every new commit updates the live site.

## Contact

- Email: chekrisaid87@gmail.com
- LinkedIn: [said-chekri-c87](https://www.linkedin.com/in/said-chekri-c87)
- GitHub: [csdgeschaft-a11y](https://github.com/csdgeschaft-a11y)

## Credits

Based on a portfolio template by React Bits Pro. The template is free for personal and commercial use, but may not be resold or redistributed as a template.
