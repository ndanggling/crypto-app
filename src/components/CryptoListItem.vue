<template>
  <!-- Satu baris item crypto -->
  <ion-item class="crypto-item">
    <ion-label class="ion-text-wrap">

      <!-- Grid tiga kolom: Rank | Nama | Harga -->
      <div class="row">

        <!-- Kolom RANK -->
        <div class="col rank">
          <div class="label">RANK</div>
          <div class="value">{{ coin.rank }}</div> <!-- Rank coin -->
        </div>

        <!-- Kolom NAMA + SYMBOL -->
        <div class="col middle">
          <div class="name">{{ coin.name }}</div>     <!-- Nama lengkap -->
          <div class="symbol">{{ coin.symbol }}</div> <!-- Symbol coin -->
        </div>

        <!-- Kolom HARGA USD -->
        <div class="col price">
          <div class="label">USD</div>
          <!-- Format harga dengan 2 angka desimal -->
          <div class="value">{{ Number(coin.price_usd).toFixed(2) }}</div>
        </div>

      </div>
    </ion-label>
  </ion-item>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { IonItem, IonLabel } from '@ionic/vue';

export default defineComponent({
  name: 'CryptoListItem',
  components: { IonItem, IonLabel },

  // Komponen menerima data crypto melalui props
  props: {
    coin: {
      type: Object,
      required: true // Wajib ada agar tidak error
    }
  }
});
</script>

<style scoped>
/* Tampilan background item */
.crypto-item {
  --background: #f8e6a5;
  --padding-start: 12px;
  --inner-padding-end: 12px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

/* Grid tiga kolom agar sejajar vertikal */
.row {
  display: grid;
  grid-template-columns: 70px 1fr 100px; /* Kiri | Tengah | Kanan */
  align-items: center;
  gap: 8px;
}

/* Kolom Rank */
.rank .label {
  font-size: 10px;
  color: #555;
}
.rank .value {
  font-weight: 700;
}

/* Kolom Nama Coin */
.middle .name {
  font-size: 11px;
  text-transform: uppercase;
  color: #555;
}
.middle .symbol {
  font-size: 18px;
  font-weight: 700;
}

/* Kolom Harga */
.price {
  text-align: left;
}
.price .label {
  font-size: 10px;
  color: #555;
}
.price .value {
  font-weight: 700;
  font-size: 15px;
}
</style>
