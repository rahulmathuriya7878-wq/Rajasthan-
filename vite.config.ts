import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {createServer, defineConfig, type Plugin} from 'vite';

function prerenderSeoPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'prerender-seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir || 'dist');
    },
    async closeBundle() {
      const server = await createServer({
        configFile: false,
        plugins: [],
        server: {middlewareMode: true},
        appType: 'custom',
        optimizeDeps: {noDiscovery: true},
        logLevel: 'silent',
      });
      try {
        const mod = (await server.ssrLoadModule('/src/ssr/prerender.ts')) as {
          prerenderDist: (dir: string) => Promise<void>;
        };
        await mod.prerenderDist(outDir);
      } finally {
        await server.close();
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), prerenderSeoPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'icons';
            }
            return undefined;
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
