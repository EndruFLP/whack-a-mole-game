import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
	resolve: {
		alias: {
			'@playcore': fileURLToPath(new URL('./playCore/playCore', import.meta.url)),
		},
	},
});
