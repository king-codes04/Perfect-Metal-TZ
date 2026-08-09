# PerfectMetalTZ

This is a production-ready React + Vite landing site for Perfect Metal TZ, a glass and metal fabrication business based in Tanzania.

## Run locally

- Install dependencies: `npm install`
- Start the development server: `npm run dev`
- Build for production: `npm run build`
- Type-check the app: `npm run typecheck`
- Preview the production build: `npm run preview`

## Production hosting

The project is prepared for static hosting and container deployment.

### GitHub Pages (recommended)

1. Push this project to a GitHub repository.
2. In GitHub, open Settings → Pages.
3. Select GitHub Actions as the source.
4. Commit and push the changes; the workflow will build and deploy automatically.

### Docker

- Docker build: `docker build -t perfectmetal-tz .`
- Run the container: `docker run -p 80:80 perfectmetal-tz`

The app uses a SPA-friendly nginx configuration so routes resolve correctly on refresh.
