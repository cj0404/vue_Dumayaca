// import { createApp } from 'vue'
// import App from './App.vue'
// import router from './router/index.js'
// import 'bootstrap/dist/css/bootstrap.min.css'

// createApp(App).use(router).mount('#app')

// import { createApp } from 'vue'
// import App from './App.vue'
// import router from './router'

// createApp(App).app.use(router).app.mount('#app')

import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
// import 'bootstrap/dist/css/bootstrap.min.css';

createApp(App).use(router).mount('#app');
