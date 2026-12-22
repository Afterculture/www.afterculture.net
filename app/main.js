import { hydrate, mount } from 'svelte';
import './app.css';
import App from './App.svelte';

const target = document.getElementById('app');

// The production build is prerendered, so hydrate. The dev server serves an empty shell, so mount.
if (target.firstElementChild) hydrate(App, { target });
else mount(App, { target });
