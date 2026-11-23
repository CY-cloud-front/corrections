import { defineConfig } from 'vite'

// One page per exercise, to test them separately.
export default defineConfig({
  build: {
    rollupOptions: {
      input: ['index.html', 'ex1.html', 'ex2.html', 'ex3.html', 'ex4.html'],
    },
  },
})
