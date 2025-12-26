import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import VueComponents from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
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
