import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // Define o base path dinamicamente. Se o modo for 'gitlab', usa o subdiretório.
  const base = mode === 'gitlab' ? '/guia-mudancas-climaticas-datasus/' : '/';

  return {
    base: base,
    plugins: [vue()],
  }
})
