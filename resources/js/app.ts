import '../css/app.css';
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from '@/App.vue';
import { initPreferences } from '@/lib/preferences';
import { applyTheme, watchSystemTheme } from '@/lib/theme';
import { router } from '@/router';

applyTheme();
initPreferences();
watchSystemTheme();

createApp(App).use(createPinia()).use(router).mount('#app');
