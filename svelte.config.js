import adapter from '@sveltejs/adapter-static';
import { mdsvex } from 'mdsvex';

export default {
  kit: {
    adapter: adapter({
      fallback: '404.html'
    }),
    prerender: {
      entries: ['*'] // Prerender all pages
    }
  },

	extensions: ['.svelte', '.svx', '.md'],

	preprocess: [
		mdsvex({
			extensions: ['.md']
		})
	]

};