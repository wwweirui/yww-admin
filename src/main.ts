import App from './App.vue'
import { createApp } from 'vue'
import ElementPlus from 'element-plus'

import './style.css'


// 解决移动端点击事件失效问题
document.addEventListener(
    'touchstart',
    function () { },
    { passive: false }
)

const app = createApp(App)
app.use(ElementPlus)
app.mount('#app')
