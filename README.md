# Bekkas — Software Engineer Portfolio

A React and Vite portfolio featuring selected software projects, experience, skills, and contact links.

## Local development

```bash
npm install
npm run dev
```

Run `npm run build` for a production build and `npm run lint` for static checks.

## Site

The portfolio is deployed at [future-fs-01-topaz-eight.vercel.app](https://future-fs-01-topaz-eight.vercel.app). Contact is available through a form backed by EmailJS and through an email link. The site also provides a CV download and LinkedIn link. Project cards link to their source repositories and to live sites when available.

Built with React, Vite, Tailwind CSS, and Lucide icons.

The contact form expects `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in a local `.env` file. Never commit that file.
