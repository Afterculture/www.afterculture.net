# www.afterculture.net

Static site served by GitHub Pages. The lexigraphy page (`/lexigraphy/`) is a [Svelte](https://svelte.dev) app built with [Vite](https://vite.dev) and Tailwind CSS v4, using [Bun](https://bun.sh).

```sh
bun install        # install dependencies
bun run dev        # dev server with hot reload
bun run build      # build app/ into lexigraphy/
bun run preview    # serve the built output at /lexigraphy/
```

Source lives in `app/`. The built output in `lexigraphy/` is committed because Pages serves it directly. Rebuild and commit it after any change in `app/`. The build empties `lexigraphy/` first, so do not put hand-written files there.
