
import { createApp } from 'vue';
import App from './App.vue';
import store from './store';
import vuetify from './plugins/vuetify'; // Auto-created by vue add vuetify

createApp(App).use(store).use(vuetify).mount('#app');