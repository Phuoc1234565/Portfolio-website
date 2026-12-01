import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwind from '@tailwindcss/vite'

export default defineConfig(async () => {
  // Read only the specifically approved public file, never a CV from Downloads.
  const fsModule = 'node:fs'
  const fs: { existsSync(path: URL): boolean; readFileSync(path: URL): Uint8Array } = await import(fsModule)
  const cv = new URL('./public/cv/nguyen-the-phuoc-cv.pdf', import.meta.url)
  let publicCv = ''
  if (fs.existsSync(cv)) {
    const bytes = fs.readFileSync(cv)
    const decoder = new TextDecoder('latin1')
    if (!decoder.decode(bytes.subarray(0, 5)).startsWith('%PDF-') || !decoder.decode(bytes.subarray(-1024)).includes('%%EOF')) {
      throw new Error('public/cv/nguyen-the-phuoc-cv.pdf phải là bản PDF công khai hợp lệ.')
    }
    publicCv = 'verified'
  }
  return {
    plugins: [vue(), tailwind()],
    server: {
      fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/output/pdf/**'] },
    },
    define: { 'import.meta.env.VITE_PUBLIC_CV': JSON.stringify(publicCv) },
  }
})
