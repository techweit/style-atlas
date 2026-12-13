import { createApp } from 'vue';
import App from './App.vue';
import { setupTheme } from '../shared/theme.js';
import './style.css';

createApp(App).mount('#app');
setupTheme();
