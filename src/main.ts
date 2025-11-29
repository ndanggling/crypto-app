// src/main.ts
// -> Fungsi: inisialisasi app, mendaftarkan plugin, mount app ke DOM.
// -> Jelaskan: kenapa axios didaftarkan global (supaya bisa pakai this.axios di komponen).


import { createApp } from 'vue';
import App from './App.vue';   // root component — tunjukkan file ini
import router from './router'; // router SPA
import axios from 'axios';
import VueAxios from 'vue-axios';



import { IonicVue } from '@ionic/vue';


/* CSS Ionic (biar tampilan komponen Ionic rapi) */
import '@ionic/vue/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/float-elements.css';
import '@ionic/vue/css/text-alignment.css';
import '@ionic/vue/css/text-transformation.css';
import '@ionic/vue/css/flex-utils.css';
import '@ionic/vue/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* @import '@ionic/vue/css/palettes/dark.always.css'; */
/* @import '@ionic/vue/css/palettes/dark.class.css'; */
import '@ionic/vue/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

const app = createApp(App)
  .use(IonicVue)    // register Ionic components & runtime
  .use(router) // register Vue Router
  .use(VueAxios, axios); // register axios global -> this.axios

  // tunggu router siap sebelum mount untuk menghindari race condition


router.isReady().then(() => {
  app.mount('#app');
});

