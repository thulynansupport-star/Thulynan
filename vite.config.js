import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { faqs } from './src/data/faqs.js';

function injectFaqSchemaPlugin() {
  return {
    name: 'inject-faq-schema',
    transformIndexHtml(html) {
      const faqSchema = {
        '@type': 'FAQPage',
        '@id': 'https://thulynan.in/#faq',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      };
      const serialized = JSON.stringify(faqSchema, null, 2).replace(/</g, '\\u003c');
      return html.replace('/* __FAQ_SCHEMA_INJECT__ */', serialized);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), injectFaqSchemaPlugin()],
  server: {
    port: 3000,
    open: false,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});

