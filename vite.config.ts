import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import relay from 'vite-plugin-relay-lite'

export default defineConfig({
	plugins: [relay(), react()],
})
