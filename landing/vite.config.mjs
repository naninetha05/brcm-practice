import {defineConfig} from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
 plugins:[tailwindcss()], esbuild:{jsx:'automatic'},
 build:{outDir:'dist',lib:{entry:'main.tsx',formats:['es'],fileName:()=> 'hero.js',cssFileName:'hero'},rollupOptions:{output:{assetFileNames:'hero.css'}}},
 define:{'process.env.NODE_ENV':'"production"'}
})

