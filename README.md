# test-tech-se-tt

React SPA on Vite with Redux Toolkit, React Router, and Axios — ready for Vercel deployment.

## Stack

- **Vite** + **React** (JavaScript)
- **Redux Toolkit** + **react-redux**
- **React Router**
- **Axios**
- **CSS Modules**

## Local development

```bash
npm install
npm run dev
```

App runs at [http://localhost:5173](http://localhost:5173).

## Environment variables

Copy the example file and set your API base URL:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Base URL for Axios client (`src/api/client.js`) |

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework Preset: **Vite** (auto-detected).
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Add `VITE_API_URL` in **Environment Variables** if needed.

SPA routing is handled by [`vercel.json`](vercel.json).

## Project structure

```
src/
├── app/          # Redux store & slices
├── api/          # Axios client
├── components/   # Shared UI components
├── pages/        # Route pages
├── routes/       # React Router config
└── styles/       # Global CSS & variables
```
