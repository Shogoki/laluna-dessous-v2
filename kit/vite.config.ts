import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			preprocess: vitePreprocess(),
			// Vercel rejects discontinued Node.js runtimes, so pin the runtime explicitly.
			// See https://svelte.dev/docs/kit/adapter-vercel for more information.
			adapter: adapter({ runtime: 'nodejs26.x' })
		})
	]
});
