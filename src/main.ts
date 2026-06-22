import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import {Tabbar, TabbarItem, Toast} from 'vant';
import {createRouter, createWebHistory} from 'vue-router'
import routes from "./config/route.ts";
import 'vant/es/toast/style';
import '../globle.css';
const app =createApp(App)


app.use(Toast);
app.use(Tabbar);
app.use(TabbarItem);
const router = createRouter({
    history: createWebHistory(),
    routes,
})


app.use(router)
app.mount('#app')
// app.mount('#app')