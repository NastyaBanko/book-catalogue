# Book Catalogue

## Task
[Task description](https://drive.google.com/file/d/1RBRcuH-_oAvtjem5Xs0c4NXZ8I38aYyH/view)

## How to run the app
Requires Node.js 22.18 or newer.

```bash
npm install      # install build tools
npm start        # development server at http://localhost:3000
npm run build    # optimized production build in dist/
```

The build output is `dist/index.html`, `dist/bundle.js` and `dist/assets/` (icons).

### Deployment (GitHub Pages)
Visit link https://nastyabanko.github.io/book-catalogue/

## Folder structure
| Folder | Contents |
|---|---|
| `src/` | HTML template and the JavaScript entry point |
| `src/api/` | Requests to the Open Library API |
| `src/components/` | Functions that render the UI |
| `src/utils/` | Helpers: debounce, localStorage, themes |
| `src/styles/` | CSS files |
| `src/assets/` | SVG icons |
| `.github/workflows/` | Deployment configuration |
