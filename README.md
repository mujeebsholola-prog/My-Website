# Emily Editorial Portfolio

React and Vite portfolio website for Emily, independent book editor and beta reader.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## Vercel

Import this GitHub repository into Vercel. Use the repository root, build command `npm run build`, and output directory `dist`.

## Migration note

This public repository contains the website frontend only. AppDeploy-specific backend code and private sign-in configuration have not been copied. For this first Vercel deployment, review and enquiry forms prepare an email for the visitor to send, and the private dashboard shows a migration notice. Database storage, Google authentication and managed dashboard features are not active yet.
