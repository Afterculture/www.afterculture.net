# www.afterculture.net

Static site. Styles in `lexigraphy/` are built with Tailwind CSS v4 using [Bun](https://bun.sh).

```sh
bun install        # install dependencies
bun run build      # compile lexigraphy/input.css to lexigraphy/tailwind.css (minified)
bun run watch      # rebuild on change
```

`lexigraphy/tailwind.css` is committed. Rebuild and commit it after changing classes in `lexigraphy/index.html`.
