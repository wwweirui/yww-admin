import App from './App.vue'
import { createApp } from 'vue'

import './style.css'


// 解决移动端点击事件失效问题
document.addEventListener(
    'touchstart',
    function () { },
    { passive: false }
)

const app = createApp(App)
app.mount('#app')
