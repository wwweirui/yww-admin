import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'url'
import path from 'path'

import AutoImport from 'unplugin-auto-import/vite'
import VueComponents from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default ({ mode }: { mode: string }) => {
  const root = process.cwd()
  const env = loadEnv(mode, root)
  const { VITE_VERSION, VITE_PORT, VITE_BASE_URL, VITE_API_URL, VITE_API_PROXY_URL } = env

  console.log(`🚀 API_URL = ${VITE_API_URL}`)
  console.log(`🚀 VERSION = ${VITE_VERSION}`)

  return defineConfig({
    define: {
      __APP_VERSION__: JSON.stringify(VITE_VERSION)
    },
    base: VITE_BASE_URL,
    server: {
      port: Number(VITE_PORT),
      proxy: {
        '/api': {
          target: VITE_API_PROXY_URL,
          changeOrigin: true,
          // secure: false,
          // rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
      host: true
    },
    // 路径别名
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@views': resolvePath('src/views'),
        '@imgs': resolvePath('src/assets/images'),
        '@icons': resolvePath('src/assets/icons'),
        '@utils': resolvePath('src/utils'),
        '@stores': resolvePath('src/store'),
        '@styles': resolvePath('src/assets/styles')
      }
    },
    plugins: [
      // 配置 Vue 插件
      vue(),
      // 配置 Tailwind CSS 插件
      tailwindcss(),
      // 配置 Element Plus 自动导入
      VueComponents({
        resolvers: [ElementPlusResolver()],
      }),
      ElementPlus({
        // 可选：使用 SCSS 源码（需安装 sass 依赖），方便自定义主题
        useSource: true,
      }),
      // 配置自动导入 Vue 相关 API
      AutoImport({
        // 自动导入 Vue 相关 API
        imports: ['vue', 'vue-router', 'pinia', '@vueuse/core'],
        // 生成自动导入的类型声明文件（关键！解决 TS 类型提示）
        dts: 'src/types/import/auto-imports.d.ts',
        // 自动导入 Element Plus 相关 API
        resolvers: [ElementPlusResolver()],
      }),
    ],
  })
}


function resolvePath(paths: string) {
  return path.resolve(__dirname, paths)
}
