# www.afterculture.net

Static site served by GitHub Pages. The lexigraphy page (`/lexigraphy/`) is a [Svelte](https://svelte.dev) app built with [Vite](https://vite.dev) and Tailwind CSS v4, using [Bun](https://bun.sh).

```sh
bun install        # install dependencies
bun run dev        # dev server with hot reload
bun run build      # build app/ into lexigraphy/ and prerender index.html
bun run preview    # serve the built output at /lexigraphy/
```

Source lives in `app/`. The built output in `lexigraphy/` is committed because Pages serves it directly. Rebuild and commit it after any change in `app/`. The build empties `lexigraphy/` first, so do not put hand-written files there.

## Prerendering

`bun run build` runs `build.js`: it builds the client with Vite, then renders `App.svelte` on the server (`app/entry-server.js`, via `svelte/server`) and injects the HTML in place of the `<!--app-html-->` marker in `lexigraphy/index.html`. The browser hydrates that markup (`app/main.js`), so crawlers, link previews and no-JS visitors get the full text. The dev server serves an empty shell and mounts instead.

Sections are visible by default. A small inline script in `app/index.html` adds a `js` class to `<html>`, and only then does `app.css` hide sections for the reveal-on-scroll animation.
