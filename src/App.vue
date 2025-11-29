<!-- src/App.vue -->
<template>
  <!-- Root Ionic app; semua halaman dirender di dalam router-outlet -->
  <ion-app>
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from '@ionic/vue';
</script>
