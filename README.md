# Edison Robotics Centre STEM Learning Portal

A modern React + Vite classroom learning portal for Edison Robotics Centre. It includes student dashboards, STEM course cards, notes and materials, a teacher admin area, classroom mode, dark/light theme support, and Netlify SPA deployment settings.

## Demo Logins

Teacher/admin:

```text
Username: teacher
Password: Edison@123
```

Student:

```text
Username: aiden.tan
Password: edison123
```

## Current MVP Data Storage

This version stores created classes and student accounts in browser `localStorage`.

That means it is suitable for:

- Demo launch
- Classroom laptop prototype
- Netlify-hosted official preview
- Testing real workflows before backend integration

For real multi-device production use, connect the same screens to Supabase, Firebase, or another backend database so all classroom laptops share the same accounts and class data.

## Tech Stack

- React + Vite
- Tailwind CSS
- React Router DOM
- Framer Motion
- Lucide React
- Mock JSON-style local data

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build

```bash
npm run build
```

The production build is generated in `dist`.

## Netlify Deployment

Netlify is configured through `netlify.toml`.

- Build command: `npm run build`
- Publish directory: `dist`
- SPA routing redirect: enabled
- Node version: 20

## Project Structure

```text
src/
  assets/
  components/
  data/
  hooks/
  layouts/
  pages/
  routes/
```

All current content is mock data, making the app ready for future backend integration.
