// Client build, then prerender app/index.html with the server-rendered App into lexigraphy/index.html.
import { build, createServer } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';

await build();

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'warn' });
try {
    const { renderApp } = await server.ssrLoadModule('/entry-server.js');
    const { body } = renderApp();
    const file = new URL('./lexigraphy/index.html', import.meta.url);
    const html = await readFile(file, 'utf8');
    if (!html.includes('<!--app-html-->')) throw new Error('Prerender marker <!--app-html--> missing from built index.html');
    await writeFile(file, html.replace('<!--app-html-->', () => body));
    console.log('Prerendered lexigraphy/index.html');
} finally {
    await server.close();
}
