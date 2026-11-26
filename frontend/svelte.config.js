import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-node';

export default {
	// https://github.com/sveltejs/vite-plugin-svelte/blob/main/docs/preprocess.md
	preprocess: vitePreprocess({
		// required for TS enums (not natively supported by Svelte 5)
		script: true
	}),
	kit: {
		// default options are shown
		adapter: adapter({
			// if true, will create a Netlify Edge Function rather
			// than using standard Node-based functions
			// edge: false,
			// if true, will split your app into multiple functions
			// instead of creating a single one for the entire app.
			// if `edge` is true, this option cannot be used
			// split: false
		})
	}
};
