[![Netlify Status](https://api.netlify.com/api/v1/badges/53ba50de-45fa-4fed-a9a0-1e7de1f8dbbf/deploy-status)](https://app.netlify.com/sites/funny-cobbler-d29c0e/deploys)

# react-simple-portfolio

This project started from Create React App. Create React App is no longer maintained and its
`react-scripts` package pulls a large number of vulnerable packages, so the build now uses
[Vite](https://vite.dev) with the same React 18 source code.

## Available scripts

### `npm start`

Runs the app in development mode on [http://localhost:5173](http://localhost:5173).
The page reloads when you change the source.

### `npm test`

Runs the tests once with [Vitest](https://vitest.dev) in a jsdom environment.

### `npm run build`

Builds the app for production into the `build` folder. The output is static, so it deploys the
same way it did before.

### `npm run preview`

Serves the contents of `build` locally, to check the production bundle.

## Project layout

- `index.html` - the page template. Vite reads this file at the project root.
- `public/` - static files that are copied as they are (css, js, fonts, images).
- `src/` - the React source. Files that contain JSX use the `.jsx` extension.
