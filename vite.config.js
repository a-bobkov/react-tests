import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react({
      // babel: {
      //   plugins: [
      //     [ 'babel-plugin-react-compiler', {
      //       compilationMode: 'annotation',
      //     }],
      //   ],
      // },
    }),
  ],
  build: {
    target: [ 'chrome140' ],
    sourcemap: true,
  }
})
