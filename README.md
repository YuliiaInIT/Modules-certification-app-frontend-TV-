# Modules Certification App - Frontend

A modern, full-stack React application built with **React Router** (framework mode), **Tailwind CSS** + **DaisyUI**, and **TanStack Query** for efficient data fetching and state management.

## Tech Stack

- **React Router v7** — Full-stack framework with server-side rendering
- **Tailwind CSS + DaisyUI** — Utility-first styling with component library
- **TanStack Query** — Powerful data fetching, caching, and synchronization
- **Vite** — Fast, modern build tooling
- **Node.js** — Backend runtime

## Features

- 🚀 Server-side rendering with React Router
- ⚡️ Hot Module Replacement (HMR)
- 🎨 Tailwind CSS + DaisyUI components
- 📦 Asset bundling and optimization
- 🔄 TanStack Query for data fetching & mutations
- 📖 Type-safe routing (framework mode)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

Install dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173` (or the next available port).

### Project Structure

```
.
├── app/
│   ├── root.jsx          # App root with QueryClientProvider
│   ├── app.css           # Global styles (Tailwind)
│   └── routes.js         # Route definitions
├── routes/
│   ├── home.jsx          # Example home route
│   └── ...               # Additional routes
├── public/               # Static assets
├── tailwind.config.cjs   # Tailwind + DaisyUI config
├── postcss.config.cjs    # PostCSS config
├── vite.config.js        # Vite config
└── package.json
```

## Building for Production

Create a production build:

```bash
npm run build
```

The build output is located in the `build/` directory:

```
build/
├── client/    # Static assets served by the browser
└── server/    # Server-side code
```

### Running Production Build Locally

```bash
npm run build
npm run start
```

## Deployment

### Docker Deployment

Build and run using Docker:

```bash
docker build -t modules-certification-app .
docker run -p 3000:3000 modules-certification-app
```

The containerized application can be deployed to:

- AWS ECS, Lambda
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway
- Vercel

### Node.js Deployment

Deploy the `build/` directory output. The app server is production-ready:

```bash
# On your server
npm install --production
npm run start
```

## Development Guide

### Adding Routes

Edit `app/routes.js` to define new routes:

```javascript
import { index, route } from "@react-router/dev/routes";
import Home from "./routes/home.jsx";
import About from "./routes/about.jsx";

export default [
  index("routes/home.jsx"),
  route("about", "routes/about.jsx"),
];
```

### Using TanStack Query

Create a query hook in your components:

```javascript
import { useQuery } from "@tanstack/react-query";

function MyComponent() {
  const { data, isLoading } = useQuery({
    queryKey: ["data"],
    queryFn: async () => {
      const res = await fetch("/api/data");
      return res.json();
    },
  });

  return isLoading ? <p>Loading...</p> : <p>{data.title}</p>;
}
```

### Styling with Tailwind + DaisyUI

Use Tailwind utility classes and DaisyUI components:

```jsx
<div className="flex gap-4">
  <button className="btn btn-primary">Primary Button</button>
  <button className="btn btn-outline">Outline Button</button>
</div>
```

See [DaisyUI docs](https://daisyui.com/) and [Tailwind docs](https://tailwindcss.com/).

## Resources

- [React Router Documentation](https://reactrouter.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [DaisyUI Components](https://daisyui.com/)
- [TanStack Query Docs](https://tanstack.com/query/latest)
- [Vite Documentation](https://vitejs.dev/)

---

Built with ❤️ using React Router, Tailwind CSS, and TanStack Query.
