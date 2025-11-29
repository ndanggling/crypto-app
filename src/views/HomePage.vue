<template>
  <ion-page>
    <!-- Header: judul halaman -->
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Crypto Prices</ion-title>
      </ion-toolbar>
    </ion-header>

    <!-- Content utama -->
    <ion-content :fullscreen="true" class="ion-padding">
      <!-- Wrapper agar tampilan terpusat seperti layar HP -->
      <!-- (berguna untuk demo agar tampilan tidak melebar di layar desktop) -->
      <div class="page-wrapper">
        <div class="phone-card">

          <!-- Tombol Refresh:
               - Memanggil fetchCoins() saat diklik
               - Disable ketika loading = true untuk mencegah multiple request -->
          <div class="refresh-wrapper">
            <ion-button
              expand="block"
              @click="fetchCoins"
              :disabled="loading"
            >
              {{ loading ? 'LOADING...' : 'REFRESH' }}
            </ion-button>
          </div>

          <!-- Daftar item cryptocurrency
               - Setiap item dirender menggunakan komponen CryptoListItem
               - v-for men-loop array coins yang diisi oleh fetchCoins() -->
          <ion-list lines="none">
            <CryptoListItem
              v-for="coin in coins"
              :key="coin.id"
              :coin="coin"
            />
          </ion-list>

        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
/*
  HomePage.vue - komponen halaman utama
  Tanggung jawab utama:
  1. Memanggil API Coinlore untuk mengambil data cryptocurrency.
  2. Menyimpan data ke dalam properti reactive `coins`.
  3. Menyediakan tombol Refresh untuk memanggil ulang API.
  4. Merender daftar menggunakan komponen CryptoListItem.
*/

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonList
} from '@ionic/vue';

import { defineComponent } from 'vue';
import CryptoListItem from '@/components/CryptoListItem.vue';

export default defineComponent({
  name: 'HomePage',
  components: {
    // Komponen Ionic yang dipakai pada template
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonList,
    // Komponen kustom untuk menampilkan satu baris data coin
    CryptoListItem
  },

  // Data reactive komponen
  data() {
    return {
      coins: [] as any[],   // Menyimpan list coin yang diambil dari API
      loading: false        // Status loading untuk tombol Refresh
    };
  },

  // Lifecycle hook: dipanggil saat komponen selesai di-mount ke DOM
  mounted() {
    // Ambil data otomatis saat halaman dibuka
    this.fetchCoins();
  },

  methods: {
    // fetchCoins: memanggil API publik Coinlore dan menyimpan hasilnya
    async fetchCoins() {
      this.loading = true; // set loading supaya tombol disable / tampil status
      try {
        // Memanggil API menggunakan axios yang terdaftar secara global (this.axios)
        // Endpoint: https://api.coinlore.net/api/tickers/
        const response = await this.axios.get(
          'https://api.coinlore.net/api/tickers/'
        );

        // response.data.data berisi array objek cryptocurrency
        const allCoins = response.data.data;

        // Ambil 7 teratas sesuai tugas (bisa diubah jika perlu)
        this.coins = allCoins.slice(0, 7);
      } catch (error) {
        // Logging: sangat berguna untuk debugging saat demo
        console.error('Gagal ambil data crypto', error);

        // Beri tahu user kalau gagal (sederhana tapi efektif untuk demo)
        alert('Gagal memuat data cryptocurrency');
      } finally {
        // Pastikan loading selalu dikembalikan ke false
        this.loading = false;
      }
    }
  }
});
</script>

<style scoped>
/* Styling kecil agar tampilan mirip layar HP dan rapi saat demo */

/* Memusatkan konten horizontally */
.page-wrapper {
  display: flex;
  justify-content: center;
}

/* Card utama yang menampung tombol + list
   - max-width membatasi lebar agar tidak melebar di layar desktop */
.phone-card {
  width: 100%;
  max-width: 420px;
  background: #f5f5f5;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  padding: 16px;
}

/* Spasi bawah tombol Refresh */
.refresh-wrapper {
  margin-bottom: 12px;
}
</style>
